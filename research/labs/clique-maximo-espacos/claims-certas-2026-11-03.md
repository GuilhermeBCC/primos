---
id: research.labs.clique-maximo-espacos.claims-certas-2026-11-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-03
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# O que temos certeza sobre o clique máximo

**Autor intelectual:** Guilherme Farias Lima. A observação dele foi esta: "o problema é no mínimo estranho. Temos todas as
informações, cada aresta pode ser mapeada antes, sabemos todas as conexões, e mesmo assim é difícil." Ele pediu para
cercar o problema procurando padrões, e para começar levantando todas as claims de que temos certeza. O agente
(arquiteto, em chat) juntou o que o lab já tinha e organizou aqui.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Este
documento não cria resultado novo: ele junta os resultados e cita a fonte de cada um.

**Três graus de certeza:**
- **P (provado):** a prova curta está aqui ou no documento citado. Vale para todo grafo.
- **M (medido):** saiu de um script do lab. Vale para o que foi medido, e o escopo vem junto.
- **L (literatura):** resultado conhecido, `[NÃO LIDO]` ou `[relato]`. Não foi conferido pelo lab.

Documentos citados: [[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]] (seções pelo título),
[[research/labs/clique-maximo-espacos/relatorio-2026-10-29.md]] (por §) e
[[research/labs/clique-maximo-espacos/regras-de-exclusao.md]] (por X).

## 1. O que é um clique (P)

- **P1. Um grupo é clique se e só se não tem nenhuma aresta ausente dentro.** Um não-clique tem um par sem aresta, e
  um par sem aresta impede o clique. Conferido em todos os grafos de 6 vértices: `zeros-certificado.js`,
  CONFERENCIA 1867776/1867776.
- **P2. Herança:** todo pedaço de um clique é clique. Todo grupo que contém um não-clique é não-clique. Então os 1 de
  cada camada descem e os 0 sobem. Os 0 de todas as camadas são gerados pelos 0 de G (as ausentes).
- **P3. ω(G) = n − (menor cobertura das ausentes):** tirar um vértice de cada aresta ausente deixa um clique, e
  todo clique vem assim. Regra X16, relatório §25 `[NÃO LIDO — atribuição de memória]` para a literatura.
- **P4. Impacto de uma aresta:** ela está em C(n−2, k−2) grupos da camada k, a linha n−2 de Pascal.
  `xor-identificadores.js`, IMPACTO 1 3 3 1 com n = 5.
- **P5. Tudo é linear até o último passo:** e(S), as arestas dentro de S, obedece (k−2)·e(S) = soma de e(S−v).
  `contador-momentos.js`, LINEAR 26123/26123. A única conta não linear é "e(S) = C(k,2)?".

## 2. Por que é difícil, mesmo sabendo tudo (P)

- **P6. O "sim" tem prova curta, o "não" não tem uma conhecida.** Para "existe K_k", basta mostrar k vértices e
  conferir C(k,2) arestas. Para "não existe", não há nada para mostrar: é preciso excluir todos os C(n,k) grupos.
  É a assimetria NP × coNP (L4).
- **P7. A pergunta é um OU sobre muitos grupos.** "Existe um grupo completo?" é um OU de C(n,k) testes E. Cada
  teste E é local e fácil, mas o OU é global. As informações locais estão todas lá; o que custa é combinar.
- **P8. Totais não decidem.** A estrela de 3 arestas e o triângulo têm os mesmos |E| e P2, e portanto as mesmas
  somas d e d² em toda camada, e só um tem triângulo (`contador-momentos.js`, linha NAO). Em 7 vértices, os totais
  c_1..c_3 deixam 17 vetores ambíguos para K_4 (`contagem-inferior.js`, GLOBAL).
- **P9. Um número só por camada, feito de somas ou XOR, responde "todos?" e não "existe?".** A soma é linear, e o
  "existe" é um OU, que não é linear. `xor-identificadores.js`: XU com 16 bits erra 26977 grafos de 6 vértices na
  camada 3. Regra X4 ("responder um OU com um teste E").
- **P10. A camada tem uma luz por grupo, C(n,k), qualquer que seja a codificação.** O melhor identificador custa 1
  bit por grupo (OR das ausentes, `melhor-identificador.js`). XOR precisa de C(k,2) bits (dependência linear), OR das
  presentes também (bit próprio por aresta), e a soma precisa de log₂ bits. Regras X1 e X2.

## 3. O que prova o "não" e onde cada coisa falha

- **P11. Todo certificado de zeros abaixo é sólido** (nunca diz "não" quando existe):
  - emparelhamento de r ausentes: ω ≤ n − r;
  - partição em cores: ω ≤ número de cores;
  - descascar: uma peça de tamanho i de um K_m tem m − i extensões dentro dele;
  - theta de Lovász: ω ≤ ϑ(Ḡ) (L7).
  Os scripts conferem que nunca matam um K_ω que existe.
- **M1. Cores fecham o "não" em 5 de 13 grafos sorteados; com blocos de 3, em 6 de 13** (`zeros-certificado.js`).
- **M2. Só contar (descascar) precisa do nível ω no pior caso geral:** n = 6 exaustivo e n = 8, 10, 14 adversarial
  (`nao-pior-caso-geral.js`). Nível ω é força bruta.
- **M3. Cores + descascar:** nível 1 em todos os grafos de 5 e 6 vértices e na fábrica até 16. Mas a junção de t
  grafos de Grötzsch exige o nível t = ω/2 (`nao-cores-descascar.js`).
- **M4. Theta + descascar:** nível 0, 0, 1 na junção de 1, 2, 3 Grötzsch. O excesso do teto é cerca de 0.41 a 0.46
  por cópia (`theta-lovasz.js`, conta por cópia no chat de 2026-11-02). Ainda cresce.
- **M5. O espectro corta o que já era barato:** o teto λ1 + 1 acertou ω em 0 de 11 grafos (`grafo-inteiro.js`). A
  poda espectral poupou no máximo uma pergunta, e calcular λ1 custou mais que a busca (`espectro-poda.js`).
- **M6. A simetria poupa até o tamanho do grupo:** fixar uma aresta no Paley 101 levou a prova de 7692 para 27 nós
  (`simetria-orbitas.js`). O grupo do Paley é polinomial, e o pedaço que sobra quase não tem simetria. Num grafo
  geral não há simetria.

## 4. Onde está o custo (M)

- **M7. Mesmo sabendo ω, a prova quase não encurta:** em G(120, 0.9), de 1860.3 ms para 1776.0 ms
  (`quanto-falta.js`). O custo é provar o "não".
- **M8. Na escada, a camada ω + 1 é barata e o custo está nas camadas do meio.** Pular camadas piorou de 9.41 a
  614.53 vezes (`pular-camadas.js`), porque as camadas de baixo são a poda do "não". Relatório §22: a dobra gasta no
  meio.
- **M9. Modo direto e busca binária perdem para a escada** (`busca-binaria-camadas.js`): a camada do meio é a
  maior, e o "não" lê tudo.
- **M10. A ramificação com cores ganhou de todos os modos medidos** em nós e em relógio, nos grafos até 300
  vértices (relatório §24 a §31).

## 5. Literatura (L), não conferida pelo lab

- **L1.** Clique máximo é NP-difícil, e a versão de decisão é NP-completa (Karp, 1972) `[NÃO LIDO — de memória]`.

  > **Nota datada — 2026-11-23 (OP-989; base [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.1b).**
  > O texto do L1 acima não foi alterado. O site pequalnp.com tem, com status `checked` pelo verificador Lean
  > **deles** (nada foi compilado aqui), estas peças [LIDO — enunciado em inglês e início do Lean, retrato
  > `checados.json` versão `1b4701072c8906a1`]:
  > - `L-lib-031`: SAT é NP-completo (Cook-Levin);
  > - `L-lib-032`: 3-SAT é NP-completo (Karp 1972);
  > - `L-lib-041`: se L₁ é NP-difícil e L₁ se reduz a L₂ em tempo polinomial, então L₂ é NP-difícil;
  > - `L-meta-103`: de uma CNF φ sai um grafo e uma cobertura que fica a no máximo 1 da mínima, e que é mínima
  >   **se e só se** φ é insatisfatível. O enunciado diz de si mesmo: "no running time, no encoding, no circuit";
  > - `L-meta-478`: a numeração dos vértices desse grafo fica abaixo de 3(E + 1), com E o tamanho do código de φ.
  >   É uma cota de tamanho, **não** um enunciado de tempo polinomial.
  >
  > **O que falta para fechar.** Nenhum lema do retrato diz que o mapa φ ↦ grafo de `L-meta-103` (`cvcGraph`) é
  > computável em tempo polinomial. A busca foi exaustiva (revisor subagente, 2026-11-24, `JSON.stringify` de cada
  > um dos 1197 lemas, Lean incluído; reconferida pelo arquiteto com `conf2.js` no scratchpad da sessão):
  > `cvcGraph` aparece em 9 lemas — `L-meta-103`, `L-meta-474`, `L-meta-475`, `L-meta-478`, `L-meta-479`,
  > `L-meta-485`, `L-meta-496`, `L-meta-497`, `L-meta-554`. O controle positivo é o próprio `L-meta-103`. Só `L-meta-554` junta `cvcGraph` com
  > `ComputableInPolyTime`, mas ele depende de 13 fatos dados como hipótese e conclui uma redução para circuitos,
  > sem enunciar a computabilidade de `cvcGraph`. `L-meta-499` e `L-meta-508` são polinomiais, mas sobre **outro**
  > grafo (subdividido em fendas) e sobre o circuito de cobertura. Nenhum lema junta clique, conjunto independente
  > ou cobertura com `NPHard`, `NPComplete` ou `PolyTimeReducible`. Para fechar faltam mais duas coisas:
  > - `L-meta-103` dá uma lacuna de 1. O alvo da redução é c₀ − 1, com c₀ o tamanho da cobertura explícita, e c₀
  >   também tem de ser calculável em tempo polinomial;
  > - `L-lib-041` fala de linguagens sobre `Bool`. Precisa de uma codificação das instâncias de cobertura ou de
  >   clique, e o retrato não traz essa codificação. Com o elo que falta, a conta fica assim `[juízo]`: cobertura com alvo τ é NP-difícil; α(H) = n − τ(H);
  > e ω(G) = α(Ḡ). Logo o L1 segue. As peças acima trocam parte do "de memória" por artefato externo nomeado. Não são
  > prova pronta, e o L1 continua `[NÃO LIDO]` quanto a Karp.
- **L2.** Aproximar ω dentro de n^(1−ε) é NP-difícil (Håstad; Zuckerman) `[NÃO LIDO — de memória]`.
- **L3.** Os algoritmos exatos conhecidos são exponenciais com base menor que 2 (Tarjan–Trojanowski, Robson)
  `[NÃO LIDO]`. Sob a hipótese ETH, não existe 2^(o(n)) `[NÃO LIDO]`. Regra X15.
- **L4.** Uma prova curta do "não" para todo grafo daria NP = coNP `[relato: definição de coNP, de memória]`.
- **L5.** Com k fixo, K_k se acha em cerca de n^(ωk/3) pela multiplicação de matrizes (Nešetřil–Poljak), onde ω
  é o expoente da multiplicação `[NÃO LIDO]`. Relatório §34 e §35.
  - *Nota de 2026-11-27.* A OpenAI publicou em 2026-11-24 um preprint que diz que esse expoente é **exatamente 9/4**
    sobre todo corpo `[LIDO — README de github.com/openai/math, preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026; paper não lido]`.
    O Lean deles cobre só circuitos **sem divisão**, um escopo menor que o do paper `[LIDO — mesmo README]`. Não há
    revisão humana `[relato: busca web feita em 2026-11-26, a véspera desta nota]`. L5 usa o produto de matrizes de
    inteiros, e inteiros cabem em ℚ, que é um corpo. Mas a ponte entre o expoente "sobre todo corpo" do preprint e o
    custo de L5 não foi conferida `[hipotese]`. Se valer, L5 vira n^(3k/4): k=3 → n^2.25, k=6 → n^4.5, k=12 → n^9
    (`node -p "[3,6,9,12].map(k=>2.25*k/3)"`). Não muda X15 nem X25 `[juizo]`: com k que cresce o custo segue
    exponencial, e o produto de matrizes continua pagando por todas as perguntas de uma vez.
- **L6.** Grafos perfeitos têm ω = χ, e lá o problema é polinomial `[NÃO LIDO]`.
- **L7.** ϑ(Ḡ) fica entre ω e χ e se calcula em tempo polinomial (Lovász, 1979; Grötschel–Lovász–Schrijver)
  `[NÃO LIDO]`. Há grafos em que ϑ fica muito acima de ω (Feige; Juhász) `[NÃO LIDO]`.
- **L8.** Em G(n, 1/2), ω fica perto de 2 log₂ n `[relato: de memória]`. Todo grafo tem clique ou conjunto
  independente com pelo menos ½ log₂ n vértices (Ramsey, Erdős–Szekeres) `[relato: de memória]`.

## 6. O "estranho" da observação do Guilherme, em uma frase `[juizo]`

Toda a informação é **local** (cada aresta, cada vizinhança), mas a pergunta é **global** (um OU sobre C(n,k)
grupos). O "sim" se prova com um grupo, e o "não" precisa de um argumento que valha para todos os grupos ao mesmo
tempo. Todas as rotas medidas para esse argumento (totais, cores, descascar, simetria, theta) têm um pior caso que
cresce (P8 a P11, M2 a M6).

## 7. Primeiro cerco: onde cada prova do "não" quebra (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Começar a cercar o problema pelos padrões.

**Mapa completo dos grafos pequenos.** `node experimentos/mapa-obstrucoes.js 7` para n = 5 a 7, e
`node experimentos/mapa-obstrucoes.js 8 rapido` para n = 8. A escada de provas é:
- A: cores gulosas;
- B: cores exatas (χ);
- C: cores + descascar nível 1;
- D: theta;
- E: nada.

Contagem em grafos rotulados:

| n | grafos | A | B | C | D | E |
|---|---|---|---|---|---|---|
| 5 | 1024 | 1012 | 0 | 12 | 0 | 0 |
| 6 | 32768 | 32084 | 0 | 684 | 0 | 0 |
| 7 | 2097152 | 2036337 | 749 | 60066 | 0 | 0 |
| 8 | 268435456 | 255804786 | (não medido) | 12630670 | 0 | 0 |

No n = 8 o modo rápido pula o χ, então o B cai dentro do C. A linha PADRAO desse modo não vale.

- **M11. Até 8 vértices, cores + descascar nível 1 prova o "não" em todo grafo.** O theta nunca foi preciso.
- **M12. Todo grafo com χ > ω, até 7 vértices, tem um buraco ímpar induzido (C5, C7) ou o complemento de um:**
  12/12, 684/684 e 60066/60066 (linha PADRAO). É o que diz o teorema forte dos grafos perfeitos
  `[NÃO LIDO — de memória]`. **O defeito das cores tem uma forma: o buraco ímpar.**

**A menor obstrução achada: C5 empilhados.** O adversário sorteado (`mapa-obstrucoes.js 12 adversario`) não achou
nada até 12 vértices. A nota dele ficou em 0 o tempo todo, então a busca andou às cegas. A construção achou
(`mapa-obstrucoes.js 6 c5`): junção de t ciclos C5, em que toda cópia liga em todas as outras.

| t | n | ω | cores | sobra de cores + descascar 1 | teto theta |
|---|---|---|---|---|---|
| 1 | 5 | 2 | 3 | 0 | 2.237 (prova) |
| 2 | 10 | 4 | 6 | **10 (todos vivos)** | 4.473 (prova) |
| 4 | 20 | 8 | 12 | 20 | 8.945 (prova) |
| 5 | 25 | 10 | 15 | 25 | **11.181 (não prova)** |

(t = 3 e t = 6 estão na saída)

- **M13. O padrão das obstruções é "defeito pequeno que soma".** Cada C5 dá um excesso: +1 nas cores e cerca de
  +0.24 no theta, porque √5 = 2.236 para ω = 2. A junção soma os excessos. Cada teto quebra quando a soma passa de 1:
  - cores + descascar com 2 cópias (n = 10);
  - theta com 5 cópias (n = 25).
  A junção de Grötzsch (seções da camada de bits) é o mesmo padrão, com outro defeito.
- **P12. Junção se desmonta:** se o complemento de G é desconexo, ω(G) é a soma dos ω das partes. Um clique pega um
  clique de cada parte, e partes diferentes estão todas ligadas. Essa regra resolve exatamente as duas construções.
- **M14. Mas a desmontagem quebra fácil** (`mapa-obstrucoes.js 0 juncao`). Tirando 10 arestas entre as 5 cópias de C5,
  o complemento fica conexo e ω continua 10. Cores + descascar 1 ainda deixam 24 de 25 vivos. O teto theta achado foi
  11.465, mas esse número é só o que o meu otimizador alcançou: tirar arestas não pode subir o theta verdadeiro, que
  fica ≤ 11.181. Se o theta verdadeiro prova ou não, ficou aberto. Tirando 30 arestas, tudo prova.

**Leitura `[juizo]`.**
- O cerco achou a forma da dificuldade nos grafos pequenos: **buracos ímpares**, e o que torna o "não" caro em grafos
  maiores é **somar muitos defeitos pequenos**.
- Cada defeito sozinho é fácil (C5: o theta prova). O difícil é que o excesso de cada um se acumula e nenhum teto
  local "vê" que os excessos não viram um vértice a mais de clique.
- Padrão para a próxima rodada `[hipotese]`: uma prova que **tire o excesso de cada defeito antes de somar**, como a
  decomposição faz numa junção pura, mas que sobreviva a pequenas perturbações.

## 8. Regra das peças: descontar o excesso antes de somar (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Seguir para uma regra que desconte o excesso de cada buraco ímpar.

**A regra.** Partir os vértices em peças P_1..P_r. Um clique pega um clique de cada peça, então ω(G) ≤ soma de
ω(P_i), e isso vale para **qualquer** partição (P13, prova de uma linha). Cores são peças com ω = 1. Se o C5
inteiro for uma peça, ele conta 2 e não 3, e o excesso some antes da soma.

**Como as peças nascem sem saber onde estão os defeitos:**
- começa nas classes de cor (DSATUR);
- junta 2 ou 3 peças sempre que o ω exato da união for menor que a soma (junta só se poupa);
- peça de até 16 vértices.

A versão local (nível 1) faz um vértice morrer se a regra das peças na vizinhança viva dele der < m − 1.

`node experimentos/pecas-pequenas.js` (para com erro se o teto ficar abaixo de ω ou o nível 1 matar um K_ω; não
parou):

| grafo | n | ω | cores | teto das peças | sobra nível 1 com cores | sobra nível 1 com peças |
|---|---|---|---|---|---|---|
| junção de 2 C5 | 10 | 4 | 6 | **4 (prova)** | 10 | 0 |
| junção de 5 C5 | 25 | 10 | 15 | **10 (prova)** | 25 | 0 |
| junção de 8 C5 | 40 | 16 | 24 | **16 (prova)** | 40 | 0 |
| junção de 5 C5 sem 10 arestas entre cópias | 25 | 10 | 13 | 12 | 25 | **0** |
| **junção de 8 C5 sem 20 arestas entre cópias** | 40 | 16 | 20 | 19 | 40 | **39** |
| junção de 8 C5 sem 60 arestas entre cópias | 40 | 15 | 21 | 18 | 37 | 0 |
| junção de 3 Grötzsch | 33 | 6 | 12 | 8 | 33 | **0** |
| junção de 3 Grötzsch sem 40 arestas | 33 | 6 | 10 | 8 | 33 | **0** |
| G(60, 0.8) | 60 | 16 | 22 | 21 | 59 | **0** |

(18 casos; as outras linhas estão na saída do script. O teto das peças levou de 0 a 9 ms em todos.)

A fábrica contra as peças (n = 10 a 16) achou excesso global de até 2 (teto − ω), mas a sobra do nível 1 com peças
foi 0 em todos os tamanhos.

**Leitura.**
- **M15. As peças desfazem o empilhamento puro:** o teto global ficou exato nas junções de 2 a 8 C5, onde cores e
  theta falhavam. A sobra de cada C5 sumiu antes da soma, como pedido.
- **M16. Com o nível 1, as peças derrubaram quase tudo:** junções de Grötzsch puras e perturbadas, C5 perturbados
  e grafos sorteados, todos com sobra 0. Antes, só contar ou só cores deixavam tudo vivo.
- **M17. Um caso resistiu: 8 C5 sem 20 arestas entre cópias** (sobra 39 de 40). Tirar arestas entre cópias deixa
  vértices de cópias diferentes sem ligação, a gulosa põe esses vértices na mesma cor, e as peças nascem
  **misturando cópias**. Aí os C5 não aparecem inteiros em nenhuma peça.
- **Juízo:** a regra das peças é sólida e barata, e ataca o padrão certo (defeito que soma). O ponto fraco é
  **achar as peças**: elas dependem da cor inicial. O próximo pior caso é o grafo em que os defeitos estão
  "embaralhados" com o resto.

**Precedência externa.** Partição em peças com ω conhecido é a ideia dos limites por MaxSAT e "infra-cromáticos"
para clique máximo (Li e Quan; San Segundo) `[NÃO LIDO — atribuição de memória]`. Não reivindicar como novo.

## 9. Peças pelos buracos ímpares (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Achar as peças direto pelos buracos ímpares, sem depender da cor inicial.

**Como.** `node experimentos/pecas-buracos.js`. O script:
1. procura ciclos induzidos de 5 e 7 vértices, que têm ω = 2 e pedem 3 cores;
2. escolhe buracos disjuntos, gulosamente, e cada um vira uma peça;
3. colore o resto (DSATUR) e segue a junção de peças que poupa.

O script para com erro se o teto ficar abaixo de ω ou se o nível 1 matar um K_ω que existe; não parou.

| grafo | ω | teto: peças pela cor / pelos buracos | sobra nível 1: pela cor / pelos buracos |
|---|---|---|---|
| 8 C5 sem 20 arestas entre cópias | 16 | 19 / **16 (prova)** | 40 / **0** |
| 8 C5 sem 40 arestas | 16 | 19 / 18 | 39 / **0** |
| 10 C5 sem 30 arestas | 20 | 25 / **20 (prova)** | 50 / **0** |
| 10 C5 sem 60 arestas | 20 | 24 / 22 | 50 / **0** |
| junção de 3 Grötzsch | 6 | 8 / 8 | **0** / 33 |
| G(45, 0.6) | 9 | **11** / 14 | 0 / 0 |
| G(60, 0.8) | 17 | **19** / 22 | 0 / 0 |

(13 casos; as outras linhas estão na saída)

A fábrica contra as peças pelos buracos, de n = 10 a 20, deu sobra do nível 1 igual a 0 em todos os tamanhos. O
maior excesso global foi teto − ω = 4, em n = 20.

**Leitura.**
- **M18. Buscar os buracos direto resolveu o caso que resistia:** as junções de C5 perturbadas caíram todas no
  nível 1, e várias já no teto global.
- **M19. Mas os dois jeitos de montar peças se completam, nenhum ganha sempre.** Pelos buracos ficou pior nos
  grafos sorteados (teto 14 contra 11) e falhou no nível 1 da junção de 3 Grötzsch (33 vivos), onde pela cor
  provava. Forçar buracos como peça às vezes gasta vértices que estariam melhor numa cor.
- **P14. O menor dos dois tetos também é teto** (cada um vale para qualquer grafo). Tomar o menor em todo grafo
  não é escolher método por família (regra X22): as duas contas rodam sempre. Nos 13 casos desta tabela e nos da
  §8, o menor dos dois, no nível 1, provou o "não" em todos.
- **Juízo:** o cerco avança assim: cada defeito achado (buraco ímpar, Grötzsch) vira um tipo de peça, e a pergunta
  passa a ser **como escolher as peças**. Escolher a melhor partição em peças é, ela mesma, um problema difícil
  `[hipotese]`. O pior caso deve migrar para grafos em que os defeitos se sobrepõem e nenhuma partição separa
  todos.

## 10. Buracos sobrepostos e antiburacos (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Testar o "menor dos dois" contra buracos ímpares sobrepostos.

`node experimentos/pecas-sobrepostos.js` (para com erro se um teto ficar abaixo de ω, se uma peça tiver ω errado, ou
se o nível 1 matar um K_ω que existe; não parou). As construções:
- C5[K_s] e C7[K_s]: cada vértice do ciclo vira um clique, e os buracos se cruzam em toda parte;
- antiburacos: o complemento de C7 e de C9, com ω = 3 e 4, e χ = 4 e 5;
- junções desses, e misturas.

**Primeira rodada: menor dos dois (peças pela cor, peças pelos buracos).**

| grafo | n | ω | cores | menor dos dois | sobra nível 1 |
|---|---|---|---|---|---|
| C5[K3] | 15 | 6 | 9 | **6 (prova)** | 0 |
| C7[K3] | 21 | 6 | 9 | **6 (prova)** | 0 |
| junção de 2 antiburacos C7 | 14 | 6 | 8 | 8 | **14 (todos vivos)** |
| junção de 3 antiburacos C7 | 21 | 9 | 12 | 12 | **21** |
| junção de 2 antiburacos C9 | 18 | 8 | 10 | 10 | **18** |

A fábrica contra o menor dos dois (n = 12, 16, 22) deu sobra do nível 1 igual a 0.

- **M20. Buracos sobrepostos não derrubaram a regra:** em C5[K_s] e C7[K_s], o teto global já ficou exato.
- **M21. O antiburaco derrubou:** ele é o defeito "do avesso", com ω = k e 2k+1 vértices. Ele pede k+1 cores, e juntar
  2 ou 3 cores não o reconstrói. Empilhado, a sobra soma de novo.

**Segunda rodada: antiburaco também vira peça.** Um antiburaco é um buraco no complemento. Os de 7 e 9 vértices
viram peças com ω = 3 e 4. O teto passa a ser o menor dos três (linha ANTI da saída):

| grafo | ω | menor dos três | sobra nível 1 |
|---|---|---|---|
| junção de 2 antiburacos C7 | 6 | **6 (prova)** | 0 |
| junção de 3 antiburacos C7 | 9 | **9 (prova)** | 0 |
| junção de 2 antiburacos C9 | 8 | **8 (prova)** | 0 |
| junção C5[K2] + antiburaco C7 | 7 | **7 (prova)** | 0 |
| G(30, 0.7) | 9 | 11 | 0 |
| G(40, 0.6) | 8 | 11 | 0 |

Todas as 13 construções e sorteados desta seção caíram: 11 já no teto global, as outras no nível 1.

**Leitura.**
- **M22. Com buracos e antiburacos como peças, todos os casos construídos até aqui foram provados.** Isso inclui C5
  e Grötzsch empilhados (puros e perturbados, §8 e §9) e antiburacos empilhados (esta seção).
- **O cerco fechou num formato conhecido `[juizo]`:** buracos ímpares e antiburacos são exatamente os grafos
  imperfeitos mínimos do teorema forte dos grafos perfeitos `[NÃO LIDO — de memória]`. Os defeitos que fazem as cores
  errarem são esses dois, e cada um vira uma peça.
- **O que falta dizer com honestidade:**
  - a fábrica não foi rodada contra o teto de três;
  - procurar antiburacos de 9 vértices custa até n⁹ no pior caso, com um limite de 20000 achados por busca;
  - escolher as peças continua guloso;
  - nos sorteados, o teto global ficou 2 a 3 acima de ω, e foi o nível 1 que fechou.
- **Onde o próximo pior caso deve estar `[hipotese]`:** em grafos com buracos e antiburacos **longos** (11, 13, …
  vértices), que a busca de tamanho fixo não acha, ou com tantos defeitos sobrepostos que nenhuma escolha gulosa de
  peças separa. Pela teoria (L4), alguma família tem de resistir a toda regra rápida.

## 11. Buracos e antiburacos longos contra a regra de três (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Rodar a fábrica e os buracos e antiburacos longos (11, 13 vértices) contra o teto de três:
o menor entre peças pela cor, peças pelos buracos C5/C7 e peças pelos antiburacos de 7 e 9.

`node experimentos/pecas-longos.js` usa as mesmas guardas de §10: para se um teto ficar abaixo de ω, ou se o nível 1
matar um K_ω que existe. Não parou. A fábrica faz 4 recomeços × 200 trocas por n.

| grafo | n | ω | cores | teto de três | sobra nível 1 |
|---|---|---|---|---|---|
| junção de 3 buracos C11 | 33 | 6 | 9 | **6 (prova)** | 0 |
| junção de 3 buracos C13 | 39 | 6 | 9 | **6 (prova)** | 0 |
| antiburaco C11 | 11 | 5 | 6 | 6 | 0 |
| junção de 2 antiburacos C11 | 22 | 10 | 12 | 12 | **22 (todos vivos)** |
| junção de 3 antiburacos C11 | 33 | 15 | 18 | 18 | **33** |
| junção de 2 antiburacos C13 | 26 | 12 | 14 | 14 | **26** |
| junção de 3 antiburacos C11 sem 30 arestas entre cópias | 33 | 14 | 17 | 15 | 0 |

Fábrica contra o teto de três, em n = 12, 16, 20: sobra do nível 1 = 0, e teto − ω = 0, 0, 2.

**Leitura.**
- **M23. Buracos longos caem sem peça nova:** a junção de buracos C11 e C13 já sai exata no teto global. Juntar 3
  classes de cor sem triângulo basta, e isso não depende do comprimento do buraco.
- **M24. Antiburacos longos derrubam o teto de três:**
  - o antiburaco C̄(2k+1) tem ω = k e pede k+1 cores;
  - juntar 2 ou 3 classes não o reconstrói, e a busca só acha antiburacos de 7 e 9;
  - empilhado, cada cópia soma 1 de sobra, e o nível 1 não mata nenhum vértice.

  A previsão do cabeçalho do script se confirmou: buracos caem, antiburacos resistem.
- **A perturbação ajudou de novo:** tirar 30 arestas entre cópias quebrou a simetria, e o nível 1 fechou.
- **O que isso diz `[juizo]`:** cada comprimento de antiburaco pede uma peça própria, e a busca por tamanho fixo custa
  n^L para um antiburaco de L vértices. Então "uma peça por defeito" não é uma regra rápida geral: ela só empurra o
  custo para a busca do defeito. Isso combina com L4: alguma família tem de resistir.

## 12. Antiburacos de qualquer tamanho pelo complemento (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Achar antiburacos de qualquer tamanho procurando buracos ímpares no complemento, e medir se
isso fecha as junções de C̄11 e C̄13.

**O que foi feito, e o que não foi:**
- `node experimentos/antiburacos-qualquer.js` busca, em profundidade, caminhos induzidos que fecham num ciclo ímpar de
  qualquer tamanho, de 5 até MAXP = 16;
- a busca roda no grafo (buracos, w = 2) e no complemento (antiburacos, w = (L−1)/2);
- **não** é o algoritmo polinomial de buraco ímpar `[NÃO LIDO — de memória, Chudnovsky et al. 2020]`;
- o custo é medido em nós visitados, com um teto de 200000 nós por busca. A saída diz quando o teto foi atingido;
- teto de quatro = o menor entre o teto de três (§10) e as peças por buracos e antiburacos de qualquer tamanho;
- as guardas são as de §10, e não pararam.

| grafo | n | ω | teto de três | teto de quatro | sobra nível 1 | nós da busca |
|---|---|---|---|---|---|---|
| junção de 2 antiburacos C11 | 22 | 10 | 12 | **10 (prova)** | 0 | 588 |
| junção de 3 antiburacos C11 | 33 | 15 | 18 | **15 (prova)** | 0 | 1245 |
| junção de 2 antiburacos C13 | 26 | 12 | 14 | **12 (prova)** | 0 | 826 |
| junção de 3 antiburacos C13 | 39 | 18 | 21 | **18 (prova)** | 0 | 1746 |
| junção C̄11 + C̄13 + C̄7 | 31 | 14 | 16 | **14 (prova)** | 0 | 1106 |
| junção de 3 C̄11 sem 5 arestas entre cópias | 33 | 15 | 17 | 16 | 0 | 24819 |
| junção de 3 C̄13 sem 10 arestas entre cópias | 39 | 18 | 19 | 19 | 0 | 31545 |
| junção de 3 buracos C11 | 33 | 6 | 6 | **6 (prova)** | 0 | 2334 |
| G(30, 0.5) | 30 | 6 | 7 | 7 | 0 | 24243 |
| G(30, 0.7) | 30 | 9 | 9 | **9 (prova)** | 0 | 21287 |
| G(40, 0.6) | 40 | 8 | 10 | 10 | 0 | 156227 |

Nenhuma busca da tabela bateu no teto de nós. A fábrica contra o teto de quatro (3 recomeços × 100 trocas, n = 12 e
16) deu sobra do nível 1 = 0, com teto − ω = 1.

**Quanto a busca custa quando n cresce** (linhas CUSTO, uma busca no complemento de G(n, 0.6)):

| n | nós | bateu no teto | buracos achados |
|---|---|---|---|
| 20 | 1544 | não | 180 |
| 30 | 20470 | não | 2008 |
| 40 | 124034 | não | 17233 |
| 50 | 200000 | **sim** | 29675 |
| 60 | 200000 | **sim** | 35286 |

**Leitura.**
- **M25. Peças por antiburaco de qualquer tamanho fecham o que M24 deixou aberto:** todas as junções puras de C̄11 e
  C̄13 saem exatas no teto global, e as perturbadas fecham no nível 1.
- **M26. A busca é barata onde o complemento é esparso, e explode onde ele é denso:** nas junções, o complemento é uma
  união de ciclos soltos, e a busca leva menos de 2000 nós. No complemento de G(n, 0.6), o número de buracos ímpares
  induzidos cresce rápido com n, e a busca bate no teto em n = 50.
- **O que isso diz `[juizo]`:**
  - o custo saiu do "achar o defeito de tamanho L" (n^L) e foi para "listar todos os defeitos", que cresce com o
    número de buracos;
  - listar todos não é necessário: a regra só precisa de **um** conjunto de peças disjuntas que baixe o teto;
  - o algoritmo polinomial **acha um** buraco ímpar, mas não escolhe o melhor conjunto de peças. Isso continua guloso.
- **Onde o próximo pior caso deve estar `[hipotese]`:** em grafos onde os defeitos se sobrepõem tanto que nenhuma escolha
  de peças disjuntas baixa o teto até ω. A teoria (L4) diz que alguma família resiste. A fábrica pequena (n ≤ 16)
  ainda não achou nenhuma.

## 13. Um buraco por vez (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Trocar "listar todos os buracos" por "achar um, tirar, repetir", e medir o teto e o custo.

`node experimentos/um-por-vez.js` faz o seguinte:
- acha **um** antiburaco (um buraco ímpar no complemento, de qualquer tamanho), tira seus vértices e repete;
- depois faz o mesmo com buracos no grafo, e pinta o resto com cores;
- por fim usa o mesmo `juntar()` guloso;
- as guardas são as de §10, e não pararam.

Os grafos sorteados aqui vêm de outra semente que os de §12, então os números não se comparam linha a linha.

| grafo | n | ω | teto listando todos | teto um por vez | sobra nível 1 (todos / um) | nós totais com nível 1 (todos / um) |
|---|---|---|---|---|---|---|
| junção de 3 C̄11 | 33 | 15 | 15 (prova) | **15 (prova)** | 0 / 0 | 1245 / **30** |
| junção de 3 C̄13 | 39 | 18 | 18 (prova) | **18 (prova)** | 0 / 0 | 1746 / **36** |
| junção C̄11 + C̄13 + C̄7 | 31 | 14 | 14 (prova) | **14 (prova)** | 0 / 0 | 1106 / **28** |
| junção de 3 C̄11 sem 5 arestas | 33 | 15 | 16 | **15 (prova)** | 0 / 0 | 24819 / **30** |
| junção de 3 C̄13 sem 10 arestas | 39 | 18 | 19 | **18 (prova)** | 0 / 0 | 33543 / **36** |
| junção de 8 C5 sem 20 arestas | 40 | 16 | 16 (prova) | **16 (prova)** | 0 / 0 | 14470 / **32** |
| junção de 3 Grötzsch | 33 | 6 | 8 | 8 | **33 / 33** | 47424 / 11181 |
| G(30, 0.5) | 30 | 5 | 7 | 8 | 0 / 0 | 25542 / 1023 |
| G(30, 0.7) | 30 | 9 | 10 | 11 | 0 / 0 | 30955 / 2746 |
| G(40, 0.6) | 40 | 9 | 13 | 14 | 0 / 0 | 162251 / 2944 |

Custo de uma chamada em G(n, 0.6) (linhas CUSTO): de n = 20 a 70, entre 40 e 267 nós, sem bater no teto de nós. Mas o
teto piora: em n = 70, ω = 10, as cores dão 17, e o teto um por vez dá **25**.

A fábrica contra "um por vez junto com o teto de três" (n = 12, 16, 20) deu sobra do nível 1 = 0.

**Leitura.**
- **M27. Um por vez é muito mais barato, e não perdeu nas junções:** nas construções com antiburacos e C5, ele provou
  tudo, e com 30 a 36 nós em vez de milhares. Nas perturbadas, ele foi **melhor** que listar todos: provou no teto
  global, onde listar todos deixou 1 de sobra.
- **M28. Em grafo sorteado denso, peça por defeito é pior que cor:**
  - um C5 custa 2 por 5 vértices, ou seja 0,4 por vértice;
  - em G(70, 0.6), as cores custam 17 por 70 vértices, ou seja cerca de 0,24 por vértice;
  - pegar defeitos à toa sobe o teto. Isso vale para os dois jeitos (listar todos também ficou acima das cores em
    G(40, 0.6)).

  Só o "menor de todos os tetos" salva esses casos.
- **A junção de 3 Grötzsch continua de pé:** sobra 33 nos dois jeitos. Ela não tem buraco que ajude (§9), e é o caso
  aberto mais limpo até aqui.

  > **Nota de correção (2026-11-03, mesmo dia, §14):** frase errada. Os 33 sobram só com a peça por buraco
  > **sozinha**. A §8 (linha 206) já mediu sobra **0** com peças pela cor, e o teto de três usa o menor dos tetos.
  > Então a junção de 3 Grötzsch **não** é um caso aberto da regra combinada. O erro foi comparar uma peça isolada
  > com o histórico da regra inteira.
- **O que isso pede `[hipotese]`:** pegar uma peça só quando ela custa menos por vértice que as cores ali. Isso é uma regra
  geral, não uma regra por família.

## 14. Peça só quando baixa o teto (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Pegar uma peça só quando ela sai mais barata que as cores.

`node experimentos/peca-barata.js` faz o seguinte:
- aceita um buraco h só se w(h) + cores(resto sem h) < cores(resto). As cores são as do DSATUR;
- procura os candidatos um a um: antiburacos primeiro, depois buracos;
- testa no máximo 60 candidatos por rodada;
- as guardas são as de §10, e mais uma: para se o teto "barato" passar das cores. Não parou.

**Por que o teto barato nunca passa das cores.** Ele começa nas cores do DSATUR em V. Cada peça aceita baixa a conta
w + cores(resto) em pelo menos 1. `juntar()` só troca peças quando a soma cai. Logo o teto final é ≤ cores(V).

| grafo | n | ω | cores | um por vez | barato | barato com o de três | sobra nível 1 (barato / com o de três) | nós, testes |
|---|---|---|---|---|---|---|---|---|
| junção de 3 C̄11 | 33 | 15 | 18 | 15 | **15 (prova)** | 15 (prova) | 0 / 0 | 30, 3 |
| junção de 3 C̄13 | 39 | 18 | 21 | 18 | **18 (prova)** | 18 (prova) | 0 / 0 | 36, 3 |
| junção C̄11 + C̄13 + C̄7 | 31 | 14 | 17 | 14 | **14 (prova)** | 14 (prova) | 0 / 0 | 28, 3 |
| junção de 3 C̄11 sem 5 arestas | 33 | 15 | 17 | 15 | 16 | 16 | 0 / 0 | 653, 5 |
| junção de 3 C̄13 sem 10 arestas | 39 | 18 | 20 | 18 | 19 | 19 | 0 / 0 | 1128, 7 |
| junção de 8 C5 sem 20 arestas | 40 | 16 | 20 | 16 | 18 | **16 (prova)** | 0 / 0 | 14376, 238 |
| junção de 3 Grötzsch | 33 | 6 | 12 | 8 | 8 | 8 | **0 / 0** | 671, 120 |
| G(30, 0.5) | 30 | 5 | 7 | 8 | 7 | 7 | 0 / 0 | 365, 120 |
| G(30, 0.7) | 30 | 9 | 10 | 11 | **9 (prova)** | 9 (prova) | 0 / 0 | 200, 120 |
| G(40, 0.6) | 40 | 9 | 11 | 14 | 10 | 10 | 0 / 0 | 111, 120 |
| G(70, 0.6) | 70 | 10 | 18 | 25 | **16** | 16 | não rodado (n > 45) | 346, 204 |

A fábrica contra "barato com o de três" (3 recomeços × 100 trocas, n = 12, 16, 20) deu sobra do nível 1 = 0.

**Leitura.**
- **M29. A regra "só se baixar" conserta M28:** nos sorteados, o teto barato fica **abaixo** das cores (G(70, 0.6): 16
  contra 18, onde um por vez dava 25). G(30, 0.7) saiu provado no teto global. A garantia ≤ cores tem a prova de três
  linhas acima.
- **M30. Ela é gulosa, e às vezes perde para "um por vez":** nas junções perturbadas de C̄11 e C̄13, ela aceita o
  primeiro buraco que baixa a conta, que nem sempre é o antiburaco inteiro (16 contra 15, e 19 contra 18). O nível 1
  fechou esses casos do mesmo jeito.
- **Todos os casos desta seção que rodaram o nível 1 fecharam nele.** Isso inclui a junção de 3 Grötzsch, que pela
  nota de correção da §13 nunca esteve aberta na regra combinada.
- **Estado do cerco `[juizo]`:** nenhuma construção nem a fábrica pequena (n ≤ 22) derrubou a regra combinada no nível 1.
  O pior caso que L4 promete ainda não apareceu no que se testou. Os candidatos são grafos grandes com defeitos muito
  sobrepostos, fora do alcance da fábrica atual.

## 15. Fábrica grande: a regra combinada cai no nível 1 (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Rodar a fábrica maior (n = 30 a 60) contra "barato com o de três", com o nível 1 medido.

`node experimentos/fabrica-grande.js 90000` faz o seguinte:
- usa 5 pontos de partida por n: G(n, 0.5), G(n, 0.7), e junções perturbadas de C̄11, de Grötzsch e de C5, cortadas
  para n vértices;
- dá 90 s de orçamento a cada partida;
- a nota é (sobra do nível 1, teto − ω, ω), e as trocas que não pioram são aceitas;
- a guarda contra matar um K_ω que existe não parou.

| n | partida | nota inicial | pior achado | avaliações | ms por avaliação |
|---|---|---|---|---|---|
| 30 | G(n, 0.5) | 0, 1, 6 | 0, 3, 5 | 1341 | 67 |
| 30 | G(n, 0.7) | 0, 1, 9 | 0, 3, 7 | 1040 | 87 |
| 30 | junção C̄11 perturbada | 0, 0, 14 | 0, 2, 10 | 1033 | 87 |
| 30 | junção Grötzsch perturbada | 0, 3, 6 | 0, 3, 6 | 1078 | 84 |
| 30 | junção C5 perturbada | 0, 0, 12 | 0, 3, 7 | 952 | 95 |
| 40 | G(n, 0.5) | 0, 1, 8 | 0, 3, 7 | 297 | 305 |
| 40 | G(n, 0.7) | 0, 2, 10 | 0, 4, 9 | 150 | 611 |
| 40 | junção C̄11 perturbada | 0, 0, 19 | 0, 3, 16 | 265 | 344 |
| 40 | junção Grötzsch perturbada | 0, 2, 8 | 0, 4, 9 | 103 | 911 |
| 40 | junção C5 perturbada | 0, 0, 16 | 0, 3, 11 | 275 | 333 |
| 50 | G(n, 0.5) | 0, 4, 7 | 0, 4, 7 | 140 | 649 |
| 50 | G(n, 0.7) | 0, 4, 11 | 0, 4, 11 | 31 | 3230 |
| 50 | junção C̄11 perturbada | 0, 0, 23 | 0, 3, 20 | 115 | 849 |
| 50 | junção Grötzsch perturbada | **46**, 2, 10 | **46**, 2, 10 | 19 | 5019 |
| 50 | junção C5 perturbada | 0, 0, 20 | 0, 3, 20 | 108 | 850 |
| 60 | G(n, 0.5) | 0, 4, 8 | 0, 5, 8 | 84 | 1108 |
| 60 | G(n, 0.7) | **58**, 5, 11 | **58**, 5, 11 | 4 | 32084 |
| 60 | junção C̄11 perturbada | 0, 1, 28 | 0, 2, 27 | 42 | 2361 |
| 60 | junção Grötzsch perturbada | **57**, 2, 12 | **57**, 2, 12 | 7 | 15381 |
| 60 | junção C5 perturbada | 0, 0, 24 | 0, 2, 24 | 57 | 1737 |

**Os três que escaparam já escapavam na partida:** a fábrica não precisou trocar nenhuma aresta. Até n = 40, ela não
achou nenhum.

**Por que escapam.** `node experimentos/vizinhanca-densa.js` olha 6 vértices de G(n, 0.7) (semente 7). Para matar v ao
testar K_{ω+1}, o menor teto em N(v) precisa ficar ≤ ω − 1:

| grafo | ω | vértices que morrem (de 6) | ω(N(v)) nos que sobrevivem | cores − ω(N(v)) nos que sobrevivem | menor teto − ω(N(v)) |
|---|---|---|---|---|---|
| G(40, 0.7) | 10 | 6 | — | — | — |
| G(50, 0.7) | 12 | 4 | 11, 10 | 2, 3 | 1, 3 |
| G(60, 0.7) | 13 | 1 | 12 em todos | 3 a 5 | 1 a 3 |

**Leitura.**
- **M31. Grafo sorteado denso, sem estrutura nenhuma, já derruba a regra combinada no nível 1 a partir de n ≈ 50 a 60.**
  O pior caso que L4 promete não precisou de construção: veio do acaso.
- **M32. O mecanismo:**
  - nos vértices que sobrevivem, a vizinhança já tem um K_{ω−1}. Então o teto precisa ser **exato** ali, e qualquer
    folga de 1 deixa v vivo;
  - matar v vira o mesmo problema, um nível abaixo: provar ω(N(v)) exato;
  - a folga das cores sobre ω na vizinhança cresce com n (até 5 em n = 60), e as peças só tiram 1 ou 2 dela.
- **O limite honesto da medição:** a regra usa tetos de busca (60 testes por rodada, 200000 nós, 20000 buracos de
  tamanho fixo, peças de no máximo 16 vértices). Não está medido se tetos maiores salvariam algum vértice. `[juizo]`
  Pela tabela de vizinhanças, a folga é grande demais para isso: até 3 acima de ω(N(v)).
- **O que isso diz `[juizo]`:** buracos e antiburacos explicam os defeitos **pequenos e estruturados**. Em grafo denso
  sorteado, a folga entre cores e ω vem de muitos defeitos fracos ao mesmo tempo, não de poucos defeitos fortes, e
  peça por defeito não a cobre. Esse é o caso geral, e é o que importa pelo critério do pior caso.

> **Nota de correção (2026-11-03, mesmo dia, §16):** a tabela de vizinhanças olha só a **primeira passada**. O
> descascar repete: quando um vértice morre, os vizinhos perdem um vizinho, e outros morrem em cadeia. O G(60, 0.7) da
> semente 7, que tem 5 de 6 vértices "sobrevivendo" na tabela, **fecha** no nível 1 depois das cadeias (§16). M31
> continua de pé por outros grafos (§15 e §16), mas a tabela não mede quem sobra no fim.

## 16. Nível 2 nos que escaparam (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Testar o nível 2 nos grafos que escaparam do nível 1.

`node experimentos/nivel-dois.js` faz o seguinte:
- testa K_m, com m = ω + 1;
- um vértice morre se tem menos de m − 1 vizinhos vivos, ou se o teto nos vizinhos vivos fica < m − 1;
- uma aresta viva uv morre se o teto nos vizinhos comuns vivos fica < m − 2;
- repete até parar. Se nada sobra, não existe K_m;
- o teto é o da §14 (o menor entre o de três e o barato);
- compara com o branch-and-bound `omega()` do mesmo arquivo, contando seus nós;
- os grafos são regerados com a semente 7, então não são os mesmos da fábrica da §15.

| grafo | n | ω | busca comum: ms, nós | nível 1: vivos, chamadas de teto, ms | nível 2: vivos, chamadas de teto, ms |
|---|---|---|---|---|---|
| G(60, 0.7) semente 7 | 60 | 13 | 3, 210 | **0**, 44, 2801 | — |
| G(60, 0.7), o seguinte | 60 | 12 | 4, 352 | 59, 119, 25539 | **0**, 657, 32662 |
| junção de Grötzsch perturbada, n = 50 | 50 | 10 | 104, 263928 | **0**, 69, 2854 | — |
| junção de Grötzsch perturbada, n = 60 | 60 | 12 | 1986, 5676156 | 59, 119, 14249 | **0**, 1704, 82694 |

**Leitura.**
- **M33. O nível 2 fechou os dois que escaparam do nível 1.** Nenhum caso medido até aqui precisou do nível 3.
- **M34. No relógio, a busca comum ganha com folga nesses tamanhos:**
  - no G(60, 0.7) que precisou do nível 2, a busca comum levou 4 ms, contra 32662 ms. Ela é 8166× mais rápida;
  - na junção de Grötzsch em n = 60, levou 1986 ms, contra 82694 ms. Ela é 41,6× mais rápida.
- **M35. Mas a busca comum cresce mais rápido onde há estrutura:**
  - na junção de Grötzsch, ela foi de 263928 nós (n = 50) para 5676156 (n = 60), ou seja 21,5× para 10 vértices a mais;
  - o descascar faz no máximo uma chamada de teto por vértice e por aresta em cada rodada, e o número de rodadas é
    limitado pelo número de vértices e arestas. Cada chamada tem tetos de busca fixos e peças de no máximo 16
    vértices. Então o número de chamadas é polinomial em n.
  - `[hipotese]` Existe um n a partir do qual o nível 2 ganha da busca comum na junção de Grötzsch. Não está medido:
    com 41,6× de vantagem hoje e 21,5× de crescimento por 10 vértices, o cruzamento ficaria perto de n ≈ 70. É uma
    extrapolação de dois pontos.
- **O limite honesto:** o nível 2 fechar aqui não prova que ele fecha sempre. Pela teoria (L4), algum grafo tem de pedir
  níveis cada vez maiores, e o nível J custa cerca de n^J chamadas.

## 17. Junção de Grötzsch crescendo: o cruzamento não veio (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Medir n = 66 e 77, e ver se o nível 2 passa a busca comum (M35).

`node experimentos/nivel-dois.js grotzsch 5 6 7` mede t cópias inteiras de Grötzsch (n = 11t), com 20 arestas tiradas
entre cópias e semente 11. Não há corte, então os grafos não são os da §16.

| t | n | ω | busca comum: ms, nós | nível 1: vivos, ms | nível 2: vivos, ms | descascar ÷ busca comum (tempo) |
|---|---|---|---|---|---|---|
| 5 | 55 | 10 | 369, 767252 | **0**, 3120 | — | 8,5× |
| 6 | 66 | 12 | 6720, 19553615 | **0**, 34200 | — | 5,1× |
| 7 | 77 | 14 | 163996, 410691661 | 77, 38430 | **0**, 541222 | 3,3× |

**Leitura.**
- **M36. A hipótese de M35, de um cruzamento perto de n ≈ 70, caiu.** Em n = 77, a busca comum ainda é 3,3× mais
  rápida.
- **M37. Mas a distância encolhe a cada cópia:** 8,5×, depois 5,1×, depois 3,3×. A cada 11 vértices:
  - a busca comum cresceu 25,5× e depois 21,0× em nós, e 24,4× em tempo de n = 66 para 77;
  - o descascar cresceu 15,8× em tempo de n = 66 para 77, e esse salto inclui a troca do nível 1 para o nível 2.
- **M38. O nível 2 fechou de novo,** agora num grafo onde a busca comum visitou 410 milhões de nós.
- **O que isso diz `[juizo]`:** são três pontos e uma só família. Se o ritmo de 24× contra 16× se mantiver, o
  cruzamento fica perto de n ≈ 88 a 99. Isso continua sendo extrapolação, não medida. Pelo critério do pior caso,
  o que conta é que a busca comum explode **nesta** família, e que o descascar continua polinomial no número de
  chamadas enquanto o nível não sobe.

## 18. n = 88: o descascar passa a busca comum (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Rodar t = 8 (n = 88) para testar o cruzamento.

`node experimentos/nivel-dois.js grotzsch 8` usa a mesma construção da §17.

| n | ω | busca comum: ms, nós | nível 1: vivos, ms | nível 2: vivos, chamadas de teto, ms | descascar total, ms |
|---|---|---|---|---|---|
| 88 | 16 | 11592710, 10875157917 | 88, 41115 | **0**, 3136, 569069 | 610184 |

**Cuidado com o relógio.** Os ms vêm de `performance.now()`, que conta tempo de relógio. Durante a rodada, o processo
tinha 4330 s de CPU depois de cerca de 2 h 35 de relógio (`Get-Process node`, às 21:28). Então a máquina parou ou
dividiu a CPU no meio, e o tempo da busca comum, que rodou primeiro, está **inflado**. Por isso a comparação justa
usa **nós**:
- em n = 77, a busca comum fez 2504 nós por ms (410691661 nós em 163996 ms, §17);
- nesse ritmo, os 10875157917 nós de n = 88 levariam cerca de 72 min.

**Leitura.**
- **M39. Em n = 88, o descascar ganhou da busca comum.** Pelo relógio cru, ele foi 19,0× mais rápido. Pela
  estimativa corrigida por nós, foi 7,1× mais rápido. Ganha nas duas contas.
- **M40. Os ritmos de n = 77 para n = 88:**
  - a busca comum cresceu 26,5× em nós;
  - o nível 2 cresceu 1,05× em tempo: 569069 contra 541222 ms. O descascar inteiro cresceu 1,13×;
  - o número de chamadas de teto no nível 2 foi de 2212 para 3136.
- **O que isso diz, e o que não diz `[juizo]`:**
  - nesta família, a busca comum explode, e o descascar de nível 2 quase não cresce. O cruzamento ficou entre
    n = 77 e 88, dentro da faixa prevista na §17;
  - é **uma** família construída. Nos sorteados G(60, 0.7), a busca comum ganhou por 8166× (§16). O critério do pior
    caso pede as duas coisas juntas: uma regra que nunca perca feio em nenhuma família;
  - o nível 2 fechou todo caso medido até aqui. A teoria (L4) diz que alguma família pede níveis cada vez maiores, e
    essa família ainda não apareceu.

## 19. Corrida: os dois ao mesmo tempo (acréscimo de 2026-11-03)

**Pedido do Guilherme.** Rodar a busca comum e o descascar juntos, e parar no primeiro que terminar.

`node experimentos/corrida.js` faz o seguinte:
- roda cada método num `worker_thread`, e o primeiro que devolve uma prova encerra o outro;
- o descascar **não recebe ω**. Ele começa de um clique guloso, testa K_{m} com m = tamanho + 1, primeiro no nível 1 e
  depois no nível 2, e desiste se sobrar algo;
- os grafos são os da §16 (semente 7) e os da §17/§18 (semente 11).

| grafo | n | vencedor | ω provado | ms até a prova | descascar: clique guloso, nível, ms |
|---|---|---|---|---|---|
| G(60, 0.7) semente 7 | 60 | busca comum | 13 | 28 | interrompido |
| G(60, 0.7) o seguinte | 60 | busca comum | 12 | 27 | interrompido |
| G(40, 0.5) | 40 | busca comum | 7 | 23 | interrompido |
| junção de 3 C̄11 sem 5 arestas | 33 | busca comum | 15 | 28 | interrompido |
| junção de 5 Grötzsch | 55 | busca comum | 10 | 390 | interrompido |
| junção de 6 Grötzsch | 66 | busca comum | 12 | 8078 | interrompido |
| junção de 7 Grötzsch | 77 | busca comum | 14 | 159894 | interrompido |
| junção de 8 Grötzsch | 88 | **descascar** | 16 | **778069** | 16, 2, 778037 |

**Leitura.**
- **M41. A corrida acompanha o melhor dos dois em todas as famílias medidas:**
  - onde a busca comum é rápida, ela venceu em cerca de 0,03 s;
  - na junção de 8 Grötzsch, o descascar venceu em 13,0 min. A busca comum sozinha levou 3,22 h no relógio inflado
    da §18, ou cerca de 72 min pela conta corrigida por nós. A corrida é 14,9× mais rápida pelo relógio e 5,6× pela
    conta corrigida.
- **M42. O preço de rodar os dois:**
  - o descascar levou 1,28× mais tempo na corrida do que sozinho (778037 contra 610184 ms), porque divide a máquina;
  - a busca comum na corrida ficou entre 0,97× e 1,20× do tempo sozinha (§17), nas três junções de Grötzsch onde
    venceu;
  - o custo de CPU é no máximo 2× o do vencedor.
- **M43. O clique guloso achou ω** no único caso em que o descascar chegou ao fim (16 em n = 88). Nos outros, ele foi
  interrompido antes de terminar, então não está medido se o guloso achou ω ali.
- **O que isso diz `[juizo]`:**
  - a corrida é uma regra geral: ela não escolhe método por família. Ela herda o pior caso do **melhor** dos dois em
    cada grafo, não do pior;
  - ela não muda a teoria (L4): continua existindo grafo onde os dois explodem. O ganho é que cada um cobre o ponto
    fraco do outro nas famílias vistas até aqui.

## 20. Caça ao nível 3 (acréscimo de 2026-11-04)

Pedido do Guilherme: achar um grafo em que o nível 2 ainda deixa vértices vivos. Script:
`experimentos/nivel-tres.js` (`node experimentos/nivel-tres.js`, cerca de 4,4 h no total). Ele:
- acha um clique guloso de tamanho k e testa K_{k+1}, nível 1 e depois nível 2, como o lado descascar da §19;
- sorteia G(70, 0.7), G(70, 0.8) e G(80, 0.75) com semente 13;
- monta a junção **pura** (sem tirar arestas) de 6 e 7 Grötzsch, onde ω = 2t é conhecido (soma das partes);
- monta a junção de 9 e 10 Grötzsch sem 20 arestas entre cópias, semente 11, como a §17.

Nota do script: o cabeçalho `research-meta` falhou na montagem (arquivo de cabeçalho ausente no scratchpad, o `sed`
avisou e a cadeia seguiu) e foi acrescentado depois da corrida. O corpo que rodou é o mesmo.

| grafo | n | guloso k | ω conhecido | nível 1: vivos, ms | nível 2: vivos, arestas vivas, chamadas, ms | veredito |
|---|---|---|---|---|---|---|
| G(70, 0.7) | 70 | 13 | — | 70, 20912 | 0, 0, 853, 31866 | nível 2 prova ω = 13 |
| G(70, 0.8) | 70 | 18 | — | 0, 33534 | — | nível 1 prova ω = 18 |
| G(80, 0.75) | 80 | 15 | — | 80, 33384 | 0, 0, 1424, 124453 | nível 2 prova ω = 15 |
| junção pura de 6 Grötzsch | 66 | 12 | 12 | 66, 10191 | **66, 1935, 2001, 201171** | **pede nível ≥ 3** |
| junção pura de 7 Grötzsch | 77 | 14 | 14 | 77, 18769 | **77, 2681, 2758, 490686** | **pede nível ≥ 3** |
| junção de 9 Grötzsch sem 20 arestas | 99 | 18 | — | 99, 82500 | 92, 3904, 17548, 8813077 | sobra: guloso abaixo de ω **ou** pede nível ≥ 3 |
| junção de 10 Grötzsch sem 20 arestas | 110 | 20 | — | 110, 98166 | 110, 5625, 5735, 4335673 | sobra: guloso abaixo de ω **ou** pede nível ≥ 3 |

**Leitura.**
- **M44. Achada uma família que pede nível ≥ 3: a junção pura de Grötzsch.** Em t = 6 e t = 7 o guloso acha ω
  (12 e 14), então K_{ω+1} não existe, e mesmo assim o nível 2 não mata **nenhum** vértice (66 de 66, 77 de 77).
- **M45. Tirar arestas ajudou o descascar.** A junção perturbada de 7 Grötzsch fecha no nível 2 (§17, M38); a pura,
  com o mesmo n = 77, não fecha. A pura é a mais simétrica: toda aresta enxerga a mesma vizinhança comum.
- **M46. Os sorteados densos não pedem nível 3.** G(70, 0.7) e G(80, 0.75) fecham no nível 2; G(70, 0.8) fecha no
  nível 1.
- **M47. As junções perturbadas de 9 e 10 Grötzsch ficam em aberto.** O guloso achou 2t (18, 20), mas ω não é
  conhecido, e o nível 2 levou 2,45 h e 1,20 h sem fechar. Não dá para separar "guloso baixo" de "pede nível 3".
- **O que isso diz `[juizo]`:**
  - confirma a teoria L4 dentro do descascar: cada nível fixo tem uma família que escapa, e aqui ela apareceu cedo;
  - a junção pura tem uma regra geral e exata que o descascar não usa: se o **complemento** do grafo se parte em
    pedaços desligados, ω é a soma de ω de cada pedaço. Isso não é truque de família: vale para todo grafo e custa
    uma busca de componentes no complemento. Mas a perturbação (tirar arestas entre cópias) liga o complemento e
    desarma a regra, então ela não resolve a junção perturbada `[hipotese]`.

## 21. Teto com o complemento partido (acréscimo de 2026-11-04)

Pedido do Guilherme: pôr no teto a regra da §20. Script: `experimentos/complemento-partido.js`
(`node experimentos/complemento-partido.js "pura de 6,pura de 7"` e, em segundo plano,
`node experimentos/complemento-partido.js "pura de 10,pura de 20,sem 20"`).

A regra vale para todo grafo. Primeiro, ela parte o complemento de G[W] em pedaços desligados. Todo vértice de um
pedaço é vizinho de todo vértice dos outros pedaços, então ω é a **soma** de ω dos pedaços. Depois, se o próprio G[W]
se parte em pedaços desligados, ω é o **máximo** de ω dos pedaços. As duas regras se aplicam de forma recursiva, e o
teto antigo (`tFinal`) só entra nos pedaços que não se partem. Quando há partição, o script usa **só** a soma ou o
máximo dos tetos dos pedaços, **sem** tirar o mínimo com o teto antigo do conjunto inteiro. Isso foi escolhido para
não pagar `tFinal` em vizinhanças grandes, e a M50 mostra o preço.

| grafo | n | pedaços do complemento | guloso k | ω conhecido | teto do grafo inteiro: antigo, partido | nível 1: vivos, ms | nível 2: vivos, chamadas, ms | veredito |
|---|---|---|---|---|---|---|---|---|
| junção pura de 6 Grötzsch | 66 | 6 × 11 | 12 | 12 | 15, **12** | 0, 157 | — | o teto partido já prova ω = 12 |
| junção pura de 7 Grötzsch | 77 | 7 × 11 | 14 | 14 | 18, **14** | 0, 196 | — | o teto partido já prova ω = 14 |
| junção pura de 10 Grötzsch | 110 | 10 × 11 | 20 | 20 | não medido, **20** | 0, 507 | — | o teto partido já prova ω = 20 |
| junção pura de 20 Grötzsch | 220 | 20 × 11 | 40 | 40 | não medido, **40** | 0, 1928 | — | o teto partido já prova ω = 40 |
| junção de 7 Grötzsch sem 20 arestas | 77 | 1 × 77 | 14 | — | 18, 18 | 77, 30430 | 0, 2269, 238414 | nível 2 prova ω = 14 |
| junção de 9 Grötzsch sem 20 arestas | 99 | 1 × 99 | 18 | — | não medido, 23 | 99, 86677 | 99, 4615, 2847367 | sobra |
| junção de 10 Grötzsch sem 20 arestas | 110 | 1 × 110 | 20 | — | não medido, 25 | 110, 97643 | 110, 5735, 4024599 | sobra |

**Leitura.**
- **M48. A família da §20 cai inteira.** Nas junções puras de 6 a 20 cópias, o teto partido do grafo inteiro já
  é igual ao guloso, e isso é prova. Com 20 cópias (n = 220) levou 1,9 s. Antes, o nível 2 rodava 201171 ms e
  490686 ms e não fechava `[relato: §20, saída de nivel-tres.js]`.
- **M49. Nas junções perturbadas o grafo inteiro não se parte** (1 pedaço), mas as vizinhanças se partem. Na junção
  de 7 cópias, o nível 2 fechou em 238 s, contra 541222 ms na §17, ou seja, 2,27× mais rápido.
- **M50. A versão sem mínimo pode afrouxar o teto.** Na junção perturbada de 9 cópias, o nível 2 da §20 deixou 92
  vivos, e este deixou 99. Somar os tetos dos pedaços pode dar mais que o teto antigo do conjunto inteiro. O conserto
  é usar o menor dos dois, mas isso custa um `tFinal` a mais por chamada. Não está medido.
- **M51. As junções perturbadas de 9 e 10 cópias continuam em aberto.** O nível 2 rodou 0,79 h e 1,12 h e não fechou.
  O ω delas continua desconhecido.
- **O que isso diz `[juizo]`:** a regra é geral e barata, e matou uma família que escapava de todo nível fixo
  testado. Ela não resolve a teoria L4. Tirar poucas arestas entre as cópias liga o complemento e desarma a regra no
  grafo inteiro, então a família perturbada segue sendo o caso difícil.

## 22. Teto partido com mínimo (acréscimo de 2026-11-04)

Pedido do Guilherme: consertar a M50. Mesmo script, com a variável `MINIMO=1`
(`MINIMO=1 node experimentos/complemento-partido.js "sem 20"`). Quando há partição, o teto passa a ser o menor entre a
soma (ou o máximo) dos pedaços e o `tFinal` do conjunto inteiro. Sem `MINIMO`, o script faz o mesmo que na §21.

| junção de t Grötzsch sem 20 arestas | n | guloso k | nível 1: vivos, ms | nível 2: vivos, chamadas, ms | quebras co, g | veredito |
|---|---|---|---|---|---|---|
| t = 7 | 77 | 14 | 77, 36705 | 0, 2206, 358934 | 1721, 965 | nível 2 prova ω = 14 |
| t = 9 | 99 | 18 | 99, 113754 | **0**, 9337, 7167169 | 6123, 5316 | **nível 2 prova ω = 18** |
| t = 10 | 110 | 20 | 110, 126217 | 110, 5735, 7589246 | 2853, 2898 | sobra |

**Leitura.**
- **M52. A junção perturbada de 9 Grötzsch está provada: ω = 18.** É o primeiro fechamento dela: a §20 (só `tFinal`)
  deixou 92 vivos, e a §21 (só partido) deixou 99. O nível 2 levou 1,99 h.
- **M53. A junção perturbada de 10 Grötzsch continua em aberto.** O número de chamadas (5735) e de quebras
  (2853, 2898) é igual ao da §21, então o mínimo não matou nenhuma aresta a mais ali. Só ficou mais lento: 2,11 h, ou
  1,89× o tempo da §21. Também é igual ao número de chamadas da §20.
- **M54. O preço do mínimo:** em t = 7, o nível 2 levou 359 s, 1,51× o da §21. Na junção pura de 6, o nível 1
  levou 2819 ms, contra 157 ms sem mínimo (teste rápido do mesmo script).
- **O que isso diz `[juizo]`:** o mínimo é a versão certa da regra, porque nunca fica pior que nenhum dos dois tetos.
  Ele custa mais tempo. A junção de 10 Grötzsch não se mexe com nenhuma das três versões, então lá o gargalo é outro:
  ou ω > 20, ou o nível 2 não basta.

## 23. ω da junção perturbada de 10 Grötzsch (acréscimo de 2026-11-04)

Pedido do Guilherme: descobrir ω do caso aberto da §22. Script: `experimentos/omega-dez-grotzsch.js`
(`node experimentos/omega-dez-grotzsch.js "9,10"`, menos de um minuto). É um certificado em duas metades, sem busca:
- **cima:** a regra das peças, ω ≤ Σ ω(P_i), tomando como peças as cópias. O script testa toda trinca dentro de cada
  cópia e não acha triângulo, então cada cópia tem ω ≤ 2;
- **baixo:** um clique achado pelo guloso, conferido par a par.

| t | n | arestas tiradas entre cópias | trincas testadas | triângulos nas cópias | teto pelas peças | clique achado (por cópia) | resultado |
|---|---|---|---|---|---|---|---|
| 9 | 99 | 20 | 1485 | 0 | 18 | 18 (2 em cada) | ω = 18 provado |
| 10 | 110 | 20 | 1650 | 0 | 20 | 20 (2 em cada) | **ω = 20 provado** |

**Leitura.**
- **M55. ω = 20 na junção perturbada de 10 Grötzsch.** O guloso não estava baixo. Então o descascar de nível 2 falha
  de verdade ali, nas três versões do teto (§20, §21, §22): é uma família que **pede nível ≥ 3**.
- **M56. Em t = 9 o certificado confere com a M52** (ω = 18), por um caminho independente.
- **Ressalva:** as peças aqui vieram de **saber como o grafo foi montado** (as cópias). Isso é um certificado, não um
  algoritmo geral: o algoritmo geral teria de **achar** peças sem triângulo sozinho.
- **O que isso diz `[juizo]`:** o teto atual parte o grafo em peças de cor (independentes, peso 1), e o Grötzsch
  precisa de 4 cores, então cada cópia custa 4 no teto em vez de 2. Uma regra geral que procure **peças sem
  triângulo** (peso 2) fecharia esta família pelo teto do grafo inteiro `[hipotese]`. Achar a partição ótima em peças
  sem triângulo é difícil no pior caso; um guloso é barato.

## 24. Teto por peças sem triângulo (acréscimo de 2026-11-04)

Pedido do Guilherme: o teto da §23, achado sem saber a montagem. Script: `experimentos/pecas-sem-triangulo.js`
(`node experimentos/pecas-sem-triangulo.js`). Ele:
- embaralha os rótulos de todo grafo (semente 5), para não usar a ordem das cópias;
- monta peças sem triângulo por guloso. Cada peça começa no vértice de menor grau. A cada passo, entre os vértices que
  não fecham triângulo, entra o que tem **menos vizinhos já na peça**. A peça vale 2, ou 1 se não tem aresta;
- usa como teto o teto partido com mínimo (§22), em que cada folha é o menor entre `tFinal` e as peças sem triângulo.

Uma primeira versão, com 4 a 32 ordens sorteadas, deu tetos de 35 a 39 no grafo inteiro da junção perturbada de 10
cópias, onde ω = 20, e foi trocada antes da medição abaixo `[relato: diagnóstico em scratchpad, não guardado no lab]`.

| grafo | n | guloso k | ω conhecido | teto do grafo inteiro: tFinal, sem triângulo | nível 1: vivos, chamadas, ms | nível 2: vivos, chamadas, ms | veredito |
|---|---|---|---|---|---|---|---|
| junção de 7 Grötzsch sem 20 arestas | 77 | 14 | 14 | 17, 16 | 0, 78, 13833 | — | nível 1 prova ω = 14 |
| junção de 8 Grötzsch sem 20 arestas | 88 | 16 | 16 | 21, 22 | 87, 175, 104437 | 0, 2391, 235318 | nível 2 prova ω = 16 |
| junção de 9 Grötzsch sem 20 arestas | 99 | 18 | 18 | 23, 22 | 0, 84, 26325 | — | nível 1 prova ω = 18 |
| junção de 10 Grötzsch sem 20 arestas | 110 | 20 | 20 | 27, 26 | 110, 110, 169751 | **0**, 4619, 2051050 | **nível 2 prova ω = 20** |
| junção pura de 10 Grötzsch | 110 | 20 | 20 | 25, **20** | 0, 88, 24972 | — | o teto sem triângulo já prova ω = 20 |
| G(70, 0.7) | 70 | 13 | 13 | 20, 22 | 70, 70, 20137 | 0, 795, 30535 | nível 2 prova ω = 13 |
| G(80, 0.75) | 80 | 15 | ver nota | 23, 27 | 80, 80, 33510 | 0, 1381, 89413 | nível 2 prova ω = 15 |

Nota sobre G(80, 0.75): aqui ele é o **segundo** sorteio da semente 13. Na §20 ele foi o terceiro, depois de
G(70, 0.8). Então **não é o mesmo grafo** da §20, e o "ω conhecido 15" que o script imprime vem de outro grafo. O
nível 2 prova ω = 15 para este grafo por conta própria.

**Leitura.**
- **M57. A junção perturbada de 10 Grötzsch fecha no nível 2:** 0,57 h, contra nenhum fechamento em 2,11 h na §22.
  A família que pedia nível ≥ 3 com os tetos antigos (§23, M55) volta a fechar no nível 2 com um teto melhor.
- **M58. A junção perturbada de 9 Grötzsch fecha já no nível 1**, em 26,3 s. A §22 precisava do nível 2, com 1,99 h.
- **M59. Nos sorteados densos o teto novo não ajuda**, porque o `tFinal` é menor ali (20 contra 22, 23 contra 27). O
  mínimo garante que nada piora.
- **M60. Uma esquisitice honesta:** t = 8 pede nível 2, mas t = 9 fecha no nível 1. O guloso é sensível a onde caem as
  20 arestas tiradas e ao embaralhamento. Isso não está explicado.
- **O que isso diz `[juizo]`:**
  - a regra geral "peças com ω pequeno, não só peças de cor" levantou o teto um degrau: de peso 1 (sem aresta) para
    peso 2 (sem triângulo). O próximo degrau natural é peso 3 (sem K4);
  - a teoria L4 não muda: um guloso de peças tem sua própria família ruim. O que mudou é que a família que escapava
    agora fecha, por uma regra que não sabe nada de Grötzsch.

## 25. Teto por peças sem K4 (acréscimo de 2026-11-05)

Pedido do Guilherme: o próximo degrau da §24. Script: `experimentos/pecas-sem-k4.js`
(`node experimentos/pecas-sem-k4.js 3,4,5,6 k4,sem`, cortado por `timeout 28800`). Ele:
- usa o mesmo guloso da §24, mas aceita v na peça se v não fecha K4 com três vértices dela. A peça vale ω(P), por
  busca exata na peça, que é pequena;
- escolhe o grafo de teste H. Antes, testou 900 grafos sorteados sem K4 com ω = 3 (n = 14, 18 e 22, semente 23), e o
  `tFinal` deu 3, o valor exato, no melhor deles. Por isso H vem da construção de Mycielski, que mantém ω e sobe o
  número de cores em 1. É a mesma que leva C5 ao Grötzsch, aqui partindo de grafos com ω = 3. A busca dos sorteados
  rodou numa versão anterior do script e foi trocada `[relato: saída em chat, 2026-11-04]`;
- monta junções de t cópias de H sem 20 arestas entre cópias, com os rótulos embaralhados (semente 5);
- compara o teto com K4 contra o teto da §24, sem K4.

Candidatos a H (todos com ω = 3):

| H | n | cores (DSATUR) | tFinal | sem triângulo | sem K4 |
|---|---|---|---|---|---|
| M(K3) | 7 | 4 | 3 | 4 | 3 |
| M(M(K3)) | 15 | 5 | 3 | 5 | 3 |
| M(C̄7) | 15 | 5 | 3 | 5 | 3 |
| **M(M(C̄7))**, o escolhido | 31 | 6 | 4 | 6 | 3 |

Junções de H. Cada cópia tem ω = 3 e a perturbação só tira arestas, então ω ≤ 3t; o guloso achou 3t, logo ω = 3t:

| t | n | teto | teto do grafo inteiro: tFinal, sem tri, sem K4 | nível 1: vivos, chamadas, ms | nível 2: vivos, chamadas, ms | veredito |
|---|---|---|---|---|---|---|
| 2 | 62 | com K4 | 9, 12, 6 | 0, 51, 1200 | — | o teto do grafo inteiro já prova ω = 6 |
| 3 | 93 | com K4 | 15, 18, **9** | 0, 82, 20880 | — | o teto do grafo inteiro já prova ω = 9 |
| 3 | 93 | sem K4 (§24) | 15, 18, 9 | 93, 93, 108187 | **84**, 6250, 1995497 | **pede nível ≥ 3** |
| 4 | 124 | com K4 | 18, 23, **12** | 0, 114, 132677 | — | o teto do grafo inteiro já prova ω = 12 |
| 4 | 124 | sem K4 (§24) | — | — | — | não terminou em 8 h (`timeout`) |

A linha t = 2 é de um teste rápido do mesmo script (`node experimentos/pecas-sem-k4.js 2 k4`).

**Leitura.**
- **M61. Nova família que pede nível ≥ 3 para o teto da §24:** junções de M(M(C̄7)) sem 20 arestas. Em t = 3, o nível
  2 rodou 0,55 h e deixou 84 de 93 vivos, com ω = 9 conhecido.
- **M62. O degrau sem K4 fecha essa família pelo teto do grafo inteiro**, em t = 2, 3 e 4. O descascar de nível 1
  também fecha: 20,9 s em t = 3, cerca de 101× menos que as 0,58 h do nível 1 + 2 sem K4, e 132,7 s em t = 4.
- **M63. Os sorteados pequenos sem K4 não separam os tetos:** o `tFinal` já dava 3 no melhor deles.
- **O que isso diz `[juizo]`:**
  - aparece uma escada: para cada degrau r ("peças sem K_{r+1}"), a junção de cópias de um grafo de Mycielski com
    ω = r escapa do degrau r − 1 e cai no degrau r. A §24 e esta seção são os dois primeiros casos;
  - isso é a teoria L4 vista por dentro: subir o degrau fecha a família de baixo e cria uma nova acima. Um teto com
    **todos** os degraus é ω(P) de cada peça, e para isso a peça precisa ser pequena;
  - a pergunta de pior caso que sobra é quanto custa subir o degrau. Cada peça paga uma busca exata de ω nela.

## 26. Quanto custa subir o degrau (acréscimo de 2026-11-05)

Pedido do Guilherme: medir o custo do degrau r. Script: `experimentos/custo-degrau.js`
(`node experimentos/custo-degrau.js 2,3,4,5 2,3,4,6,8,10,13`). Ele:
- usa o degrau r geral: peças sem K_{r+1}, pelo guloso da §24/§25, e cada peça vale ω(P) exato;
- mede o teste "fecha K_{r+1}?" e o peso com a mesma busca contada (`omegaContado`). O custo sai em nós, ms e tamanho
  da maior peça;
- testa as famílias H_r = M(M(C̄_{2r+1})), com ω = r (para r = 2 é M(M(C5))), e as junções de 2 e 3 cópias sem 20
  arestas, com os rótulos embaralhados;
- testa também G(70, 0.7) da semente 13, com ω = 13 (§20).

| grafo | n | ω | tFinal (ms) | degrau r−1: teto, peças, maior, nós | degrau r: teto, peças, maior, nós, ms |
|---|---|---|---|---|---|
| junção de 3 H_2 | 69 | 6 | 11 (1342) | 16, 16, 11, 1528 | **6**, 3, 23, 1350, 2 |
| junção de 3 H_3 | 93 | 9 | 14 (2954) | 18, 9, 24, 1736 | **9**, 3, 31, 4947, 6 |
| junção de 3 H_4 | 117 | 12 | 18 (6250) | 21, 7, 32, 1801 | **12**, 3, 39, 10912, 8 |
| junção de 3 H_5 | 141 | 15 | 21 (6079) | 24, 6, 40, 2130 | **15**, 3, 47, 28007, 22 |

As linhas de 1 e 2 cópias estão na saída do script e dão o mesmo padrão, com uma exceção: na junção de 2 H_2, o
degrau 2 deu 6, contra ω = 4.

| G(70, 0.7), ω = 13 | degrau 2 | 3 | 4 | 6 | 8 | 10 | 13 |
|---|---|---|---|---|---|---|---|
| teto | 21 | 21 | 20 | 17 | 16 | 15 | 13 |
| peças | 11 | 7 | 5 | 3 | 2 | 2 | 1 |
| maior peça | 10 | 14 | 21 | 31 | 44 | 58 | 70 |
| nós | 1499 | 1498 | 1842 | 2254 | 5003 | 10070 | 10643 |

**Leitura.**
- **M64. Nas junções de Mycielski, o degrau r = ω(H) é exato e custa milissegundos.** O guloso acha uma cópia por
  peça (a maior peça tem o tamanho de H: 23, 31, 39, 47). Os nós sobem com r, de 1350 a 28007 em 3 cópias, mas o tempo
  fica abaixo de 25 ms. O `tFinal` levou de 1 a 6 s e errou por 5 a 6.
- **M65. No sorteado denso, subir o degrau aperta o teto devagar, e as peças crescem.** De 21 no degrau 2 até 13 no
  degrau 13, quando a peça é o grafo inteiro.
- **M66. O degrau r ≥ ω não é um teto: é a busca exata.** Com uma peça só do tamanho do grafo, o peso ω(P) é a
  própria resposta, calculada pela busca comum. Aqui custou 10643 nós porque G(70, 0.7) é fácil para a busca. Nas
  junções de Grötzsch, a mesma busca no grafo inteiro custou 10875157917 nós (§18).
- **O que isso diz `[juizo]`:**
  - o degrau r é uma ponte entre colorir (r = 1, barato e frouxo) e buscar (r = ω, exato e caro). O custo está no
    **tamanho das peças**: enquanto cada peça é pequena, a busca dentro dela é barata;
  - o pior caso é uma peça grande que ainda tem cliques grandes. Aí o degrau paga a busca exata nela. A escada não
    escapa da teoria L4; ela só escolhe onde gastar;
  - a regra prática que sai daqui: subir o degrau enquanto a maior peça for pequena e o teto cair, e parar quando a
    peça engolir o grafo.

## 27. Escada adaptativa no descascar (acréscimo de 2026-11-05)

Pedido do Guilherme: pôr no descascar o degrau da §26, subindo r sozinho. Script: `experimentos/escada-adaptativa.js`
(`node experimentos/escada-adaptativa.js todos escada` e
`node experimentos/escada-adaptativa.js "Grotzsch sem,G(" escada+tfinal`).

O teto "escada" de W calcula o degrau r = 2, 3, ... (§26) e fica com o menor teto visto. Ele para de subir quando:
- a maior peça passa de 60% de |W|, porque aí o degrau vira a busca exata;
- r + 1 ≥ melhor teto;
- dois degraus seguidos não baixam o teto.

Por cima vai a regra do complemento partido com mínimo (§22). No modo "escada+tfinal", cada folha é
min(`tFinal`, escada).

A primeira versão, sem a terceira regra de parada, não terminou a junção pura de 10 Grötzsch em 550 s.

| grafo | n | ω | teto do grafo inteiro, ms | nível 1: vivos, chamadas, ms | nível 2: vivos, chamadas, ms | degraus, r máx, nós | veredito |
|---|---|---|---|---|---|---|---|
| junção de 8 Grötzsch sem 20 arestas | 88 | 16 | 20, 17 | 0, 97, 2631 | — | 1224, 9, 7654608 | nível 1 prova ω = 16 |
| junção de 10 Grötzsch sem 20 arestas | 110 | 20 | 22, 148 | 0, 104, 14547 | — | 2122, 8, 45116374 | nível 1 prova ω = 20 |
| junção pura de 10 Grötzsch | 110 | 20 | **20**, 20 | — | — | 13, 4, 74183 | o teto já prova ω = 20 |
| junção de 3 H_3 sem 20 arestas | 93 | 9 | **9**, 76 | — | — | 4, 5, 143891 | o teto já prova ω = 9 |
| junção de 4 H_3 sem 20 arestas | 124 | 12 | **12**, 126 | — | — | 4, 5, 297052 | o teto já prova ω = 12 |
| junção de 3 H_4 sem 20 arestas | 117 | 12 | **12**, 205 | — | — | 5, 6, 422792 | o teto já prova ω = 12 |
| G(70, 0.7) | 70 | 13 | 16, 11 | 0, 208, 274 | — | 975, 8, 743111 | nível 1 prova ω = 13 |
| G(80, 0.75) | 80 | 15 | 20, 21 | 80, 80, 419 | 0, 2008, 2207 | 10516, 9, 6271297 | nível 2 prova ω = 15 |

Modo "escada+tfinal", nos mesmos grafos:

| grafo | nível 1: vivos, ms | nível 2: vivos, ms |
|---|---|---|
| junção de 8 Grötzsch sem 20 arestas | 0, 27077 | — |
| junção de 10 Grötzsch sem 20 arestas | 0, 70677 | — |
| G(70, 0.7) | 0, 27134 | — |
| G(80, 0.75) | 80, 35012 | 0, 145516 |

Os sorteados são os mesmos grafos da §24: semente 13, na mesma ordem.

**Leitura.**
- **M67. A escada fecha todas as famílias da §20 à §26 no nível 1 ou pelo teto do grafo inteiro**, com uma exceção:
  G(80, 0.75), que precisa do nível 2.
- **M68. Em relação à §24**, o descascar ficou mais rápido em todos os grafos medidos dos dois lados:
  - junção perturbada de 10 Grötzsch: 14,5 s contra 0,57 h no nível 2, mais o nível 1, cerca de 153× menos;
  - junção de 8: 2,6 s, cerca de 129× menos;
  - G(80, 0.75): 2,6 s, cerca de 47× menos.
- **M69. Contra a busca comum**, na junção perturbada de 8 Grötzsch, a escada gastou 7654608 nós de busca dentro das
  peças. A busca comum gastou 10875157917 nós (§18), cerca de 1421× mais. Os nós são da mesma busca contada
  (`omegaContado`), aplicada a conjuntos diferentes.
- **M70. Juntar o `tFinal` à escada só piorou o tempo** em todos os grafos acima: de 5× a 99× mais lento, sem fechar
  nenhum caso a mais.
- **O que isso diz `[juizo]`:**
  - a escada adaptativa é hoje o melhor teto do lab. Ela é geral: não sabe nada de Grötzsch, Mycielski ou cópias;
  - ela não escapa da teoria L4. Uma família ruim para ela precisa de peças que sejam grandes **e** tenham cliques
    grandes. Aí a escada para pela regra dos 60% e o teto fica frouxo;
  - as regras de parada (60%, dois degraus sem ganho) foram escolhidas à mão. Não estão justificadas, só medidas.

## 28. Caça contra a escada (acréscimo de 2026-11-05)

Pedido do Guilherme: caçar uma família que derrube a escada da §27. Script: `experimentos/cacar-escada.js`, rodado
com um grafo por chamada e `timeout 7200` em cada um, por exemplo `node experimentos/cacar-escada.js "G(120,0.8)"`.
Os grafos são de duas famílias gerais:
- sorteados mais densos e maiores, com semente 13;
- clique escondido camuflado, com semente 29. O grafo é um G(n, p) com um clique de s vértices plantado. Cada
  vértice do clique perde arestas para fora até o grau voltar a cerca de p(n − 1), para que o grau não denuncie o
  clique. É a ideia dos testes "brock" `[NÃO LIDO — de memória, Brockington e Culberson 1996]`.

| grafo | densidade | busca comum: ω, nós, ms | guloso k | teto escada | descascar K_{k+1}: nível 1 vivos, ms / nível 2 vivos, ms | nós da escada |
|---|---|---|---|---|---|---|
| plantado n=100 p=0,75 s=20 | 0,733 | 20, 879, 10 | 20 | **20** | o teto já prova | 123418 |
| plantado n=100 p=0,75 s=24 | 0,729 | 24, 1270, 9 | 24 | **24** | o teto já prova | 64092 |
| G(100, 0.75) | 0,752 | 17, 6486, 44 | 17 | 24 | 100, 1665 / 0, 8195 | 17754748 |
| G(100, 0.85) | 0,854 | 24, 32140, 121 | 24 | 36 | 100, 3106 / 0, 102420 | 216705700 |
| plantado n=120 p=0,8 s=26 | 0,791 | 26, 20696, 72 | **25** | 33 | K_26: 26, 2218 / 26, 2223 | 9427837 |
| G(120, 0.8) | 0,802 | 21, 49219, 173 | 21 | 32 | 120, 7058 / 0, 324658 | 604980602 |

No plantado com n = 120, o guloso achou 25 < ω = 26. O descascar de K_27, partindo do ω certo, fecha no nível 1:
0 vivos, 1601 ms.

**Leitura.**
- **M71. A escada não errou em nenhum grafo. Ela perde em custo, nos sorteados densos.** A busca comum resolve todos
  em menos de 0,2 s. A escada precisa do nível 2 e gasta muito mais:

  | grafo | tempo da escada | escada / busca comum, tempo | escada / busca comum, nós |
  |---|---|---|---|
  | G(100, 0.75) | — | cerca de 226× | cerca de 2737× |
  | G(100, 0.85) | 106 s | cerca de 872× | cerca de 6743× |
  | G(120, 0.8) | 332 s | cerca de 1918× | cerca de 12292× |

  A razão cresce com n e com a densidade.
- **M72. O clique escondido camuflado não engana a escada.** Com s = 20 e s = 24, o teto do grafo inteiro já é exato.
  A escada põe o clique inteiro numa peça só, e ele é a peça que dá ω.
- **M73. Quando o guloso erra, o descascar aponta o clique escondido.** No plantado de n = 120, testar K_26 deixou
  vivos exatamente 26 vértices, nos dois níveis. É o tamanho do clique plantado. Que esses 26 são o próprio clique
  é `[hipotese]`: o script não conferiu os vértices.
- **O que isso diz `[juizo]`:**
  - a família que "derruba" a escada já estava no lab: o sorteado denso. Ela não derruba a correção, derruba o
    custo. Ali as peças da escada são grandes **e** têm cliques grandes, que é a fraqueza prevista na §27;
  - na corrida (§19), a busca comum cobre esse caso. Então a família procurada pela teoria L4, ruim para os dois ao
    mesmo tempo, continua sem exemplo medido neste lab;
  - a M73 sugere um uso novo para o descascar: quando a prova falha, os vivos restantes podem conter o clique maior.

## 29. Corrida com a escada (acréscimo de 2026-11-05)

Pedido do Guilherme: a corrida da §19, com a escada da §27 no lugar do descascar antigo, para achar um grafo lento
para os dois. Script: `experimentos/corrida-escada.js` (`node experimentos/corrida-escada.js todos`).

Cada grafo tem até 1 h, e se nenhum dos dois prova nesse tempo, ele é marcado "lento para os dois". O lado da escada:
- acha um clique guloso de tamanho k;
- calcula o teto escada do grafo inteiro;
- se não basta, descasca K_{k+1} no nível 1 e depois no nível 2.

As junções têm os rótulos embaralhados com `rng(5)` novo em cada grafo, então não são as mesmas matrizes da §27.

| grafo | n | vencedor | ω | ms até a prova | busca comum | escada |
|---|---|---|---|---|---|---|
| junção de 8 Grötzsch sem 20 arestas | 88 | busca comum | 16 | 619 | 593 ms, 277163 nós | interrompida |
| junção de 10 Grötzsch sem 20 arestas | 110 | escada | 20 | 20538 | interrompida | nível 1, teto 22 |
| junção de 12 Grötzsch sem 20 arestas | 132 | escada | 24 | 386995 | interrompida | nível 1, teto 26 |
| junção de 14 Grötzsch sem 20 arestas | 154 | escada | 28 | 865 | interrompida | o teto 28 já prova |
| junção pura de 10 Grötzsch | 110 | escada | 20 | 105 | interrompida | o teto já prova |
| junção de 4 H_3 sem 20 arestas | 124 | escada | 12 | 197 | interrompida | o teto já prova |
| junção de 3 H_4 sem 20 arestas | 117 | escada | 12 | 395 | interrompida | o teto já prova |
| junção de 8 G(15, 0.6) sem 20 arestas | 120 | escada | 40 | 157 | interrompida | o teto já prova |
| G(70, 0.7) | 70 | busca comum | 13 | 33 | 645 nós | interrompida |
| G(100, 0.85) | 100 | busca comum | 24 | 190 | 32140 nós | interrompida |
| G(120, 0.8) | 120 | busca comum | 21 | 254 | 49219 nós | interrompida |
| plantado n=120 p=0,8 s=26 | 120 | busca comum | 26 | 127 | 20696 nós | interrompida |

**Leitura.**
- **M74. Nenhum grafo foi lento para os dois.** O pior caso da corrida foi a junção de 12 Grötzsch: 6,4 min, ganhos
  pela escada. Todos os outros terminaram em menos de 21 s.
- **M75. A busca comum é muito sensível à ordem dos rótulos.** Na junção perturbada de 8 Grötzsch com os rótulos
  embaralhados, ela gastou 277163 nós. Com os rótulos na ordem das cópias, gastou 10875157917 (§18), cerca de 39237×
  mais. Então a explosão medida nas §17 e §18 era, em grande parte, da ordem dos vértices, e não só da família.
  Por que a ordem pesa tanto é `[hipotese]`: a coloração gulosa que poda a busca depende da ordem.
- **M76. A escada também varia muito entre grafos parecidos.** A junção de 12 levou 387 s no nível 1. A de 14 provou
  só pelo teto, em 0,8 s. O guloso das peças é sensível a onde caem as 20 arestas tiradas e ao embaralhamento (como a
  M60).
- **O que isso diz `[juizo]`:**
  - a corrida escada × busca comum cobriu tudo o que o lab sabe construir hoje, com folga;
  - a M75 muda a leitura das §17–§19. Parte do "B&B explode" era a ordem ruim, que uma regra geral (embaralhar, ou
    ordenar por grau) desfaz. Medir a busca comum em várias ordens é o próximo teste honesto;
  - a família da teoria L4, ruim para os dois, continua sem exemplo medido. Para achá-la, o lab precisa de grafos em
    que a busca comum é ruim em **toda** ordem, e não só na ordem de montagem.

## 30. A busca comum em várias ordens (acréscimo de 2026-11-05)

Pedido do Guilherme: medir a busca comum (B&B, `omegaContado`) em várias ordens de vértice, para separar o efeito
da ordem do efeito da família. Script: `experimentos/ordens-busca.js`
(`node experimentos/ordens-busca.js 5` e `node experimentos/ordens-busca.js 6,7,8,9,10,G100,G120`).

Ordens: a de montagem (cópia por cópia, como na §17), cinco sorteadas (`rng(1)` a `rng(5)`), grau crescente e
grau decrescente. Cada corrida para em CAP = 200000000 nós; ">=" marca o estouro. As junções são
`perturba(juncao(grotzsch(),t),20,11,rng(11))`, as mesmas da §17.

Nós gastos até a prova (saída do script):

| t | n | montagem | sorteadas 1..5 | grau cresc. | grau decr. |
|---|---|---|---|---|---|
| 5 | 55 | 767252 | 41966, 7677, 14852, 6639, 12805 | 8303 | 4886 |
| 6 | 66 | 19553615 | 153020, 22485, 57229, 78975, 2273840 | 1600695 | 30195 |
| 7 | 77 | >=200000001 | 5766240, 1224204, 186119, 2435655, 93847 | 21575944 | 859181 |
| 8 | 88 | >=200000001 | 1091476, 1310443, 4832912, 2203116, 277163 | 25168463 | 4834357 |
| 9 | 99 | >=200000001 | 17376844, 32800046, >=200000001, 27189073, 47638674 | >=200000001 | 6039373 |
| 10 | 110 | >=200000001 | 7262710, >=200000001, >=200000001, >=200000001, >=200000001 | >=200000001 | 13278520 |
| G(100,0.85) | 100 | 32140 | 35329, 31825, 24439, 35821, 57443 | 105448 | 10090 |
| G(120,0.8) | 120 | 49219 | 70429, 51356, 60756, 84255, 65567 | 103238 | 34133 |

Contas (`node -e` sobre a tabela, no chat de 2026-11-05): mediana das sorteadas 12805, 78975, 1224204, 1310443,
32800046 e >=200000000 para t = 5..10; montagem ÷ mediana = 59,9 em t=5 e 247,6 em t=6; grau decrescente cresce
2718× de t=5 a t=10, cerca de 4,86× por cópia.

O que isso mostra:

- **M77.** A ordem de montagem é o pior caso medido aqui. Em t=6 ela gasta 247,6× a mediana das sorteadas. Boa parte
  da explosão das §17/§18 era da ordem, não só do grafo.
- **M78.** Mas a família também é dura. Em t=10, 4 de 5 ordens sorteadas e o grau crescente estouram 2·10^8 nós.
  Só uma sorteada e o grau decrescente terminam. A mediana sorteada sobe muito mais rápido que n.
- **M79.** Grau decrescente foi a melhor ordem em t=5 e t=9 e nos dois sorteados densos. Em t=6, 7, 8 e 10 uma
  sorteada ganhou dela, mas ela é a única ordem que terminou em toda linha. Ela não explode até t=10, mas cresce cerca de 4,86× por cópia: [hipotese] exponencial em t.
- **M80.** Nos sorteados densos a ordem quase não importa: toda ordem fica entre 10090 e 105448 nós.
- Comparação com a escada (§27, §29): na junção t=10 a escada provou em cerca de 14,5 s a 20,5 s; a busca comum
  na melhor ordem gastou 13278520 nós em 29500 ms. [juizo] A corrida da §29 seguiu justa, mas a busca comum com
  grau decrescente fica perto da escada em t=10.

## 31. Corrida: busca comum em grau decrescente contra a escada (acréscimo de 2026-11-06)

Pedido do Guilherme: a corrida da §29 com a busca comum na ordem grau decrescente, a melhor da §30, nas junções de
t Grötzsch sem 20 arestas, t = 10 a 16. Script: `experimentos/corrida-grau.js`
(`node experimentos/corrida-grau.js 10,11,12,13,14,15,16`; o t=13 foi rodado de novo com
`node experimentos/corrida-grau.js 13`).

Diferente da §29, a corrida não para no primeiro que prova. Cada lado roda até provar ou até 1800000 ms. Os dois
recebem a mesma matriz, com os rótulos embaralhados por `rng(5)`. O empate de grau se desfaz pelo rótulo
embaralhado, então a ordem não é a mesma da §30.

| t | n | busca comum (grau decr.) | escada |
|---|---|---|---|
| 10 | 110 | ω=20, 587311 ms, 390711385 nós | ω=20, 20629 ms, teto 22, nível 1 |
| 11 | 121 | ω=22, 1004448 ms, 419644350 nós | ω=22, 14229 ms, teto 24, nível 1 |
| 12 | 132 | interrompida, >=180000000 nós | ω=24, 446214 ms, teto 26, nível 1 |
| 13 | 143 | interrompida, >=400000000 nós | ω=26, 211507 ms, teto 28, nível 1 |
| 14 | 154 | interrompida, >=440000000 nós | ω=28, 1315 ms, só o teto |
| 15 | 165 | interrompida, >=240000000 nós | ω=30, 18234 ms, só o teto |
| 16 | 176 | interrompida, >=220000000 nós | interrompida |

A primeira rodada do t=13 não vale: o computador hibernou durante ela, e o relógio contou o sono (busca comum com
só >=40000000 nós em 1800000 ms). A linha acima é a segunda rodada. [relato: o Guilherme avisou a hibernação no
chat de 2026-11-06]

Contas (`node -e`, chat de 2026-11-06): busca comum ÷ escada em tempo = 28,5× em t=10 e 70,6× em t=11; nós da busca
comum em t=10 com rótulos embaralhados ÷ nós da §30 = 29,4×.

- **M81.** Com rótulos embaralhados, grau decrescente não salva a busca comum: de t=12 em diante ela não termina em
  1800000 ms. A vitória dela em t=10 na §30 dependia do desempate (29,4× menos nós lá).
- **M82.** A escada provou t = 10 a 15. Em t=14 e t=15 bastou o teto; em t = 10 a 13 bastou o nível 1.
- **M83.** t=16 parou dos dois lados em 1800000 ms. É o primeiro candidato medido a "lento para os dois".
  [hipotese] Não sei se a hibernação também tocou essa rodada, nem se o tempo da escada sobe só por acaso de
  embaralhamento, como em t=12 contra t=13.
- [juizo] O custo da escada não sobe junto com t: 446214 ms em t=12 e 1315 ms em t=14. Ele depende de o teto
  fechar ou não, e isso varia de grafo para grafo.


**Nota de 2026-11-08 sobre a M83.** O t=16 rodou de novo com 14400000 ms por lado
(`LIMITE=14400000 node experimentos/corrida-grau.js 16`). A escada provou ω=32 em 6993833 ms (1,94 h, conta por
`node -e`), só pelo teto (nível 0, guloso 32, teto 32). A busca comum parou no limite com >=2700000000 nós. Então o
t=16 não é "lento para os dois": é lento só para a busca comum. O custo da escada aqui veio todo do teto, não do
descascar. [hipotese] Nenhuma hibernação foi avisada nesta rodada.

## 32. Onde o teto da escada gasta o tempo (acréscimo de 2026-11-08)

Pedido do Guilherme: medir onde o teto da escada gastou as horas do t=16 (nota sobre a M83). Script:
`experimentos/custo-teto-escada.js` (`node experimentos/custo-teto-escada.js t`, t = 10, 12, 13, 14, 15, 16). Mesma
matriz de `corrida-grau.js`. Ele separa os nós do teste "este vértice fecha K_{r+1} na peça?" (montar) dos nós de
ω exato de cada peça (somar). Só a chamada da escada no grafo inteiro foi cara; as das partes levaram <= 62 ms.

| t | teto final | ms do teto | degrau mais caro |
|---|---|---|---|
| 10 | 22 | 170 | (nenhuma chamada >= 1000 ms) |
| 12 | 26 | 6684 | r=8: 5260 ms |
| 13 | 28 | 454 | (nenhuma chamada >= 1000 ms) |
| 14 | 28 | 609 | (nenhuma chamada >= 1000 ms) |
| 15 | 30 | 7025 | r=8: 5610 ms |
| 16 | 32 | 4487110 | r=12: 3728128 ms |

Degraus do t=16 (saída do script):

| r | teto | peças | maior | nós teste | nós soma | ms |
|---|---|---|---|---|---|---|
| 2 | 40 | 20 | 11 | 15550 | 84 | 5 |
| 6 | 36 | 6 | 33 | 1711899 | 11040 | 530 |
| 8 | 34 | 5 | 44 | 19620820 | 173088 | 6666 |
| 9 | 35 | 4 | 49 | 81696934 | 608971 | 27467 |
| 10 | **32** | 4 | 55 | 467121430 | 4040136 | 166684 |
| 11 | 35 | 4 | 59 | 1492884266 | 12975084 | 555836 |
| 12 | 34 | 3 | 66 | 9493473578 | 56235411 | 3728128 |

Contas (`node -e`, chat de 2026-11-08): até r=10 os degraus somam 203078 ms; r=11 e r=12 somam 4283964 ms, 95,5% do
total. Nós de teste ÷ nós de soma = 156 no t=16. Cada degrau a mais custa 3,3× (r=10→11) e 6,7× (r=11→12).

- **M84.** No t=16 o teto 32 já sai no degrau r=10. Ele é igual ao guloso (32), então a prova estava pronta ali.
  Os degraus r=11 e r=12 só rodaram por causa da regra "dois degraus sem ganho", e gastaram 95,5% do tempo.
- **M85.** A escada não sabe o tamanho k do clique guloso. Se parasse quando o teto chega a k, o t=16 levaria
  203078 ms em vez de 4487042 ms (22,1× menos). [hipotese] Isso vale para toda chamada da escada no topo, onde k
  é conhecido; nas partes do complemento partido o alvo não é k, e a regra precisa de outro alvo.
- **M86.** O custo de cada degrau é quase todo do teste de montar peças (156× os nós de somar no t=16), e ele
  cresce rápido com r porque as peças crescem (maior peça 55 → 66).
- O tempo do perfil (4487043 ms, 1,25 h) é 1,56× menor que o da corrida (6993833 ms). [hipotese] Na corrida a
  busca comum rodava ao mesmo tempo, em outra thread, e dividia a máquina.

## 33. Escada com alvo (acréscimo de 2026-11-09)

Pedido do Guilherme: fazer a escada parar quando o teto chega ao alvo (M85). Script: `experimentos/escada-alvo.js`
(`node experimentos/escada-alvo.js 10,...,16` e `MODO=sem node experimentos/escada-alvo.js ...`). Mesma matriz de
`corrida-grau.js`.

O alvo:
- no topo é k, o clique guloso: teto <= k prova ω = k;
- no descascar de K_m é o próprio corte: o vértice morre se teto(N) <= m-2, a aresta se teto(W) <= m-3;
- no complemento partido (soma), as partes rodam sem alvo; se a soma já bate o alvo, a folha do todo não roda;
- no grafo partido (máximo), cada parte recebe o alvo.

Parar no alvo não muda nenhuma decisão: o valor devolvido continua sendo um teto válido, e só se para quando ele
já está do lado certo do corte. Os vereditos abaixo batem nos dois modos.

| t | k | teto | nível | com alvo, ms | sem alvo, ms | sem ÷ com |
|---|---|---|---|---|---|---|
| 10 | 20 | 22 | 1 | 12695 | 17879 | 1,41× |
| 11 | 22 | 24 | 1 | 11051 | 14401 | 1,30× |
| 12 | 24 | 26 | 1 | 285886 | 364993 | 1,28× |
| 13 | 26 | 28 | 1 | 87471 | 103710 | 1,19× |
| 14 | 28 | 28 | 0 | 90 | 725 | 8,06× |
| 15 | 30 | 30 | 0 | 706 | 6995 | 9,91× |
| 16 | 32 | 32 | 0 | 197620 | 6995004 | 35,40× |

(Razões por `node -e`, chat de 2026-11-09.)

- **M87.** Com alvo, a escada prova t = 10 a 16, todos em <= 285886 ms. O t=16 cai de 6995004 ms (1,94 h) para
  197620 ms.
- **M88.** O ganho é grande quando o teto do topo prova sozinho (nível 0: 8,06× a 35,40×) e pequeno quando é
  preciso descascar (nível 1: 1,19× a 1,41×). No descascar, a maior parte das escadas não chega ao alvo, e então
  roda inteira.
- O t=16 sem alvo levou 6995004 ms aqui, e 4487043 ms no perfil da §32, com a mesma regra. [hipotese] Variação da
  máquina; não medi.

## 34. Escada com alvo nos sorteados densos (acréscimo de 2026-11-09)

Pedido do Guilherme: rodar a escada com alvo (§33) onde ela perdia (§28, §29). Script: `experimentos/escada-alvo.js`,
com os grafos G70, G100b, G100, G120 e P120 pelo argumento
(`BB=1 node experimentos/escada-alvo.js G100b,G100,G120,P120`, `MODO=sem node experimentos/escada-alvo.js G70,G100b,G100,G120,P120`;
G70 com alvo veio de `BB=1 node experimentos/escada-alvo.js G70,14`, cortado por `timeout` no t=14). BB=1 roda
também a busca comum na ordem de montagem, depois da escada, na mesma thread.

| grafo | k | teto | nível | com alvo, ms | sem alvo, ms | busca comum: nós, ms | escada ÷ busca |
|---|---|---|---|---|---|---|---|
| G(70,0.7) | 13 | 16 | 1 | 333 | 325 | 645, 5 | 67× |
| G(100,0.75) | 17 | 24 | 2 | 7984 | 8013 | 6486, 26 | 307× |
| G(100,0.85) | 24 | 36 | 2 | 97545 | 114287 | 32140, 98 | 995× |
| G(120,0.8) | 21 | 32 | 2 | 323164 | 366682 | 49219, 150 | 2154× |
| plantado n=120 s=26 | 25 | 33 | 2 | 2430 (não provou, 26 vivos) | 4718 (não provou) | 20696, 52 | 47× |

(Razões por `node -e`, chat de 2026-11-09: sem ÷ com = 0,98, 1,00, 1,17, 1,13, 1,94.)

- **M89.** Nos sorteados densos o alvo quase não ajuda (0,98× a 1,17×). O teto do topo fica longe de k (36 contra
  24 no G(100,0.85)), então é preciso descascar no nível 2, com milhares de escadas (17064 a 35026), e quase
  nenhuma chega ao alvo.
- **M90.** A busca comum segue ganhando aqui, por 67× a 2154×. Junto com a §33, o quadro fica: a escada ganha nas
  junções (estrutura que se parte em peças), a busca comum ganha nos sorteados densos.
- O plantado não é falha do teto: o guloso acha 25 e ω = 26, então descascar K_26 tem de deixar o clique vivo. Os
  26 vivos batem com a M73. [hipotese] São o próprio clique plantado.

## 35. Os vivos do plantado são o clique (acréscimo de 2026-11-09)

Pedido do Guilherme: testar se os 26 vivos do plantado (M73, §34) formam o clique. Script:
`experimentos/escada-alvo.js`, agora com a regra abaixo (`BB=1 node experimentos/escada-alvo.js P120,G70`). Para
saber quais vértices são o clique plantado, o script refaz o sorteio de `plantado()` com a mesma semente (29).

A regra nova: se o descascar de K_{k+1} deixa exatamente k+1 vivos e eles formam clique, então ω = k+1.
Prova em poucas linhas:
- ω >= k+1, porque os vivos formam um K_{k+1}.
- O descascar nunca mata vértice de um K_{k+1}. Se existisse um K_{k+2}, cada um dos seus k+2 vértices está num
  K_{k+1} dentro dele, então os k+2 sobreviveriam. Mas só k+1 sobreviveram. Logo não há K_{k+2}, e ω = k+1.

Saída do script:

| grafo | k | vivos após nível 2 | ms total | veredito | busca comum: ω, nós, ms |
|---|---|---|---|---|---|
| plantado n=120 s=26 | 25 | 26, formam K_26, 26 de 26 no clique plantado | 2414 | prova ω = 26 | 26, 20696, 65 |
| G(70,0.7) | 13 | 0 | 264 | prova ω = 13 | 13, 645, 1 |

- **M91.** A M73 se confirma: os 26 vivos são exatamente o clique plantado, e com a regra nova a escada prova
  ω = 26 sozinha. Antes ela parava em "não provou" porque o guloso achou só 25.
- A busca comum ainda é mais rápida no plantado: 2414 ms contra 65 ms, cerca de 37× (`node -e`, chat de
  2026-11-09).

## 36. Busca comum só no núcleo que sobra (acréscimo de 2026-11-09)

Pedido do Guilherme: quando o descascar deixa vivos, rodar a busca comum só neles. Script: `experimentos/escada-alvo.js`
com `NUCLEO=1` (busca nos vivos do nível 1, pula o nível 2) ou `NUCLEO=2` (busca nos vivos do nível 2)
(`NUCLEO=1 BB=1 node experimentos/escada-alvo.js G70,P120,G80`; `NUCLEO=1 node experimentos/escada-alvo.js G100b,G100,G120`;
`NUCLEO=2 node experimentos/escada-alvo.js P120,G100b,G100,G120`).

Por que vale: todo K_{k+1} sobrevive ao descascar, então todo clique maior que k fica dentro dos vivos, e
ω = max(k, ω(vivos)).

| grafo | vivos após nível 1 | busca no núcleo: nós, ms | ms total, NUCLEO=1 | ms total, nível 2 (§34) | busca comum no grafo todo, ms (§34) |
|---|---|---|---|---|---|
| plantado n=120 s=26 | 26 | 27, 0 | 1249 | 2414 | 52 |
| G(100,0.75) | 100 (todos) | 6486, 24 | 1775 | 7984 | 26 |
| G(100,0.85) | 100 (todos) | 32140, 99 | 3377 | 97545 | 98 |
| G(120,0.8) | 120 (todos) | 49219, 156 | 7948 | 323164 | 150 |

O G(80,0.75) (`sorteado(80, 0.75, rng(13))`, k = 16, não é a matriz da §27) e o G(70,0.7) fecharam no nível 1 com
0 vivos, sem precisar de núcleo. Com NUCLEO=2 os sorteados densos fecham no nível 2 com 0 vivos, e o plantado
cai na regra da §35; nada muda.

Contas (`node -e`, chat de 2026-11-09): nível 2 ÷ NUCLEO=1 = 4,5×, 28,9×, 40,7× e 1,9×; NUCLEO=1 ÷ busca comum =
68×, 34×, 53× e 24×.

- **M92.** Pular o nível 2 e buscar no núcleo deixa a escada de 1,9× a 40,7× mais rápida, com o mesmo ω.
- **M93.** Nos sorteados densos o nível 1 não mata nenhum vértice. O núcleo é o grafo inteiro, e a busca nele
  custa o mesmo que a busca comum sozinha. Todo o tempo a mais (de 24× a 68×) é o nível 1 jogado fora.
- [juizo] Dá uma regra para o pior caso: rodar o nível 1, e se ele não mata quase nada, ir direto para a busca
  comum. O custo extra fica limitado ao nível 1 (n escadas), e as junções da §33 continuam com a escada.

## 37. Nível 1 que desiste cedo (acréscimo de 2026-11-09)

Pedido do Guilherme: fazer o nível 1 desistir cedo quando nada morre. Script: `experimentos/escada-alvo.js` com
`CEDO=10 NUCLEO=1`: na primeira rodada do nível 1, se os 10 primeiros vértices testados (na ordem dos rótulos) não
morrem, a escada desiste e a busca comum roda no grafo inteiro
(`CEDO=10 NUCLEO=1 BB=1 node experimentos/escada-alvo.js G70,G80,P120,G100b`, idem `G100,G120`, e
`CEDO=10 NUCLEO=1 node experimentos/escada-alvo.js t` para t = 10..16, com `timeout 1800` em cada).

| grafo | desistiu? | ms total | antes (§36 ou §33), ms | busca comum sozinha, ms |
|---|---|---|---|---|
| G(70,0.7) | não (fecha no nível 1) | 322 | — | 3 |
| G(80,0.75) | sim | 102 | — | 2 |
| G(100,0.75) | sim | 179 | 1775 | 15 |
| G(100,0.85) | sim | 671 | 3377 | 102 |
| G(120,0.8) | sim | 683 | 7948 | 155 |
| plantado n=120 s=26 | não (núcleo de 26) | 1333 | 1249 | 54 |
| junção t=10 | **sim, errado** | 1340148 | 12695 | — |
| junções t=11..13 | não | 9417, 274190, 88352 | 11051, 285886, 87471 | — |
| junções t=14..16 | não chega ao nível 1 | 120, 563, 184032 | 90, 706, 197620 | — |

Contas (`node -e`, chat de 2026-11-09): nos densos a regra deixa a escada 5,0× (G100) e 11,6× (G120) mais rápida que
a §36, e só 6,6× e 4,4× mais lenta que a busca comum sozinha. Na junção t=10 ela fica 106× mais lenta que a §33.

- **M94.** Nos sorteados densos a desistência cedo funciona: o custo extra cai para 10 escadas.
- **M95.** Na junção t=10 os 10 primeiros vértices não morrem na primeira rodada, a escada desiste, e a busca
  comum gasta 1391865507 nós em 1330195 ms. É um exemplo da teoria L4: qualquer regra barata de "desistir"
  tem um grafo que a engana.
- [juizo] O que dá pior caso limitado é a corrida da §29: as duas rodam juntas e a primeira que prova vence. O custo
  fica em no máximo 2× o da melhor das duas, sem precisar adivinhar quem vai ganhar. A regra CEDO só serve como
  dica de ordem, não como corte.

## 38. Corrida final (acréscimo de 2026-11-09)

Pedido do Guilherme: a corrida final, com a busca comum contra a escada com alvo (§33) e núcleo (§35, §36), sem
CEDO, em todas as famílias. Script: `experimentos/corrida-final.js` (`node experimentos/corrida-final.js todos`).
Os dois rodam juntos em threads separadas e o primeiro que prova vence. O limite é 3600000 ms por grafo.

| grafo | n | vencedor | ω | ms da corrida | melhor sozinho, ms (fonte) | corrida ÷ sozinho |
|---|---|---|---|---|---|---|
| junção 8 Grötzsch | 88 | busca comum | 16 | 613 | — | — |
| junção 10 | 110 | escada | 20 | 13267 | 12695 (§33) | 1,05 |
| junção 12 | 132 | escada | 24 | 322692 | 285886 (§33) | 1,13 |
| junção 13 | 143 | escada | 26 | 118172 | 87471 (§33) | 1,35 |
| junção 14 | 154 | escada | 28 | 165 | 90 (§33) | 1,83 |
| junção 15 | 165 | escada | 30 | 707 | 706 (§33) | 1,00 |
| junção 16 | 176 | escada | 32 | 237935 | 197620 (§33) | 1,20 |
| junção pura 10 | 110 | escada | 20 | 59 | — | — |
| junção 4 H_3 | 124 | escada | 12 | 79 | — | — |
| junção 3 H_4 | 117 | escada | 12 | 72 | — | — |
| junção 8 G(15,0.6) | 120 | escada | 40 | 210 | — | — |
| G(70,0.7) | 70 | busca comum | 13 | 26 | — | — |
| G(80,0.75) | 80 | busca comum | 16 | 35 | — | — |
| G(100,0.75) | 100 | busca comum | 17 | 49 | 26 (§34) | 1,88 |
| G(100,0.85) | 100 | busca comum | 24 | 155 | 98 (§34) | 1,58 |
| G(120,0.8) | 120 | busca comum | 21 | 211 | 150 (§34) | 1,41 |
| plantado n=120 s=26 | 120 | busca comum | 26 | 133 | 52 (§34) | 2,56 |

(Razões por `node -e`, chat de 2026-11-09. "Sozinho" veio de outra rodada, em outro momento da máquina.)

- **M96.** Nenhum grafo ficou lento para os dois: os 17 terminam, o pior em 322692 ms (junção 12).
- **M97.** A corrida custa de 1,00× a 1,88× o melhor sozinho, e 2,56× no plantado. [hipotese] O 2,56× é ruído de
  tempos pequenos (dezenas de ms), com o custo de abrir as threads e a outra thread dividindo a máquina; a
  busca comum gastou os mesmos 20696 nós nas duas rodadas.
- **M98.** O quadro se mantém: a escada ganha nas junções (menos a de 8, onde a busca comum gasta só 277163 nós), e
  a busca comum ganha nos sorteados e no plantado.
- [juizo] Isso não é prova de pior caso geral. A teoria L4 diz que existe família ruim para os dois; nenhuma das
  famílias medidas aqui é essa família.

## 39. Família ruim para os dois (acréscimo de 2026-11-09)

Pedido do Guilherme: construir uma família em que a busca comum e a escada sofrem juntas. A ideia: junção de
cópias (a busca comum sofre) cujas peças são sorteados densos (a escada sofre). Script:
`experimentos/corrida-final.js`, com o argumento `J:t:m:p` = junção de t cópias de G(m,p) sorteado com rng(31),
sem 20 arestas (rng(11)) e rótulos embaralhados (rng(5)). Exemplo:
`LIMITE=600000 node experimentos/corrida-final.js J:8:30:0.7,J:4:40:0.7`.

| grafo | n | limite, ms | vencedor | ω | ms até a prova | detalhe da escada |
|---|---|---|---|---|---|---|
| J:4:20:0.7 | 80 | 120000 | busca comum | — | 31 | — (187 nós na busca comum) |
| J:6:20:0.7 | 120 | 120000 | escada | — | 126 | nível 0 |
| J:4:30:0.7 | 120 | 120000 | escada | — | 879 | teto 41, nível 1 |
| J:6:30:0.7 | 180 | 120000 | escada | — | 9826 | teto 61, nível 1 |
| J:7:30:0.7 | 210 | 3600000 | escada | 63 | 23014 | guloso 63, teto 71, nível 1, 0 vivos |
| **J:8:30:0.7** | **240** | **3600000** | **ninguém** | — | **> 3600006** | interrompida |
| J:4:40:0.7 | 160 | 600000 | escada | 40 | 3896 | guloso 40, teto 54, nível 1, 0 vivos |
| J:6:40:0.7 | 240 | 600000 | escada | 60 | 23208 | guloso 60, teto 81, nível 1, 0 vivos |
| J:4:50:0.7 | 200 | 600000 | escada | 44 | 492959 | guloso 43, teto 44, nível 1, 159 vivos, núcleo 18168138 nós |
| J:4:40:0.5 | 160 | 600000 | busca comum | 26 | 5393 | — (1371605 nós na busca comum) |
| J:6:40:0.5 | 240 | 600000 | escada | 41 | 14215 | guloso 41, teto 42, nível 1, 0 vivos |
| J:4:60:0.6 | 240 | 600000 | escada | 36 | 976 | guloso 36, teto 36, nível 0 |

[relato: as linhas com limite 120000 vêm de uma varredura de chat de 2026-11-09 cuja saída tinha só vencedor e ms;
as outras vêm das saídas `FINAL |` do script na mesma data. J:8:30:0.7 também parou com limite 600000, em 600006 ms.]

- **M99.** J:8:30:0.7 (n = 240) é o primeiro grafo medido neste lab em que **nenhum dos dois prova em 1 h**. A
  busca comum e a escada foram interrompidas. [juizo] É um exemplo concreto do que a teoria L4 prevê, não uma
  prova de que a família é ruim para todo t.
- **M100.** O salto é brusco: com 7 cópias a escada prova em 23014 ms; com 8, passa de 3600006 ms, mais de 156,4×
  (`node -e`, chat de 2026-11-09). De 6 para 7 cópias o custo cresce só 2,3×. [hipotese] Em 8 cópias algum teto
  deixa de fechar (como na §31, entre t=12 e t=14); a saída não diz qual, porque a escada foi interrompida.
- **M101.** Ponto fraco novo do núcleo: em J:4:50:0.7 o guloso achou 43 e ω = 44. Com o alvo errado por 1, o
  descascar deixou 159 vivos e o núcleo gastou 18168138 nós; o custo é 126,5× o de J:4:40:0.7
  (`node -e`, chat de 2026-11-09). O alvo da §33 depende de o guloso acertar.

## 40. Onde a escada trava nas 8 cópias (acréscimo de 2026-11-10)

Pedido do Guilherme: medir onde a escada trava em J:8:30:0.7 (M100). Script:
`experimentos/perfil-escada-junta.js` (`LIMITE=ms node experimentos/perfil-escada-junta.js t m p`). Ele roda o
caminho do worker "esc" de `corrida-final.js` numa só thread e mede cada fase. Também imprime ω de uma peça; como
a junção sem arestas tiradas tem ω = t·ω(peça), e tirar arestas só baixa ω, esse produto é um teto.

| fase | 7 cópias (n = 210) | 8 cópias (n = 240) |
|---|---|---|
| ω(peça), t·ω(peça) | 9, 63 | 9, 72 |
| guloso k | 63, 470 ms | **69**, 795 ms |
| teto do topo (alvo k) | 71, 68 ms | 85, 82 ms |
| descascar nível 1 (m = k+1) | 0 vivos, 7734 ms | **0 mortos em 240 testes, 240 vivos**, 40501 ms |
| núcleo | não precisa | busca comum no grafo inteiro; interrompida a pedido do Guilherme |

- **M102.** Nas 8 cópias o guloso acha 69, abaixo do teto 72. Com m = 70, nenhum vértice morre: o descascar não
  corta nada, e o núcleo vira a busca comum no grafo inteiro, que já passou de 1 h na §39. Então a escada não
  trava no teto; trava porque o alvo (o guloso) está baixo e o núcleo herda o pior caso da busca comum.
- **M103.** É a mesma fraqueza da M101, mais forte: lá o guloso errou por 1 e sobraram 159 de 200; aqui o ω certo
  está entre 69 e 72 e sobram todos os 240. [hipotese] Se ω = 72, nenhum descascar com m ≤ 72 mata vértice que está
  num K_72, e o caminho para provar passa por achar o clique maior, não por um teto melhor.

## 41. Guloso com busca local (acréscimo de 2026-11-10)

Pedido do Guilherme: um guloso melhor, para o alvo da §33 não ficar baixo (M101, M102). Script:
`experimentos/perfil-escada-junta.js` com `GULOSO=busca` (`GULOSO=busca node experimentos/perfil-escada-junta.js t m p`).
O guloso novo, `cliqueBusca`, roda o guloso de antes a partir de todo vértice e pega os 10 melhores cliques
distintos. De cada um, faz até 5000 passos de busca local: põe um vértice ligado a todo o clique, se houver;
senão troca um vértice do clique por um de fora que só falta ligar a ele (troca de platô), e o que sai fica
proibido por 7 passos (tabu). Sorteios com rng(7). Não usa nada da junção: vale para qualquer grafo.

| grafo | n | t·ω(peça) | guloso velho (§39, §40) | guloso novo, ms | teto do topo | resultado | soma das fases, ms |
|---|---|---|---|---|---|---|---|
| **J:8:30:0.7** | 240 | 72 | **69** | **72**, 908 | 85 | nível 1, 0 vivos: ω = 72 | **8831** |
| **J:4:50:0.7** | 200 | 44 | **43** | **44**, 383 | 44 | **nível 0**: ω = 44 | **1174** |
| J:7:30:0.7 | 210 | 63 | 63 | 63, 682 | 71 | nível 1, 0 vivos | 10399 |
| J:6:30:0.7 | 180 | 54 | — | 54, 438 | 61 | nível 1, 0 vivos | — |
| J:4:40:0.7 | 160 | 40 | 40 | 40, 257 | 54 | nível 1, 0 vivos | — |
| J:6:40:0.7 | 240 | 60 | 60 | 60, 907 | 81 | nível 1, 0 vivos | — |
| J:4:40:0.5 | 160 | 28 | — | 26, 117 | 27 | nível 1, 0 vivos: ω = 26 | — |
| J:6:40:0.5 | 240 | 42 | 41 | 41, 555 | 42 | nível 1, 0 vivos: ω = 41 | — |
| J:4:60:0.6 | 240 | 36 | 36 | 36, 481 | 36 | nível 0 | — |
| J:6:20:0.7 | 120 | 48 | — | 48, 103 | 48 | nível 0 | — |

[relato: a soma das fases e as razões abaixo vêm de `node -e`, chat de 2026-11-10; "—" = não somado ou não impresso
antes. As rodadas são numa só thread, sem a corrida.]

- **M104.** Com o guloso novo, J:8:30:0.7 sai com ω = 72 em 8831 ms (soma das fases). Antes, nem a escada nem a
  busca comum provavam em 3600006 ms (§39): mais de 407,7× melhor. O teto do topo continua 85; o que mudou foi o
  alvo, e com m = 73 o descascar mata todos.
- **M105.** J:4:50:0.7 passa de 492959 ms (§39, com núcleo de 159 vivos) para 1174 ms, 419,9×, e agora prova no
  nível 0: o teto 44 já era igual a ω, só faltava o guloso achar 44.
- **M106.** Nos grafos em que o guloso velho já acertava, o novo dá o mesmo k e custa de 103 a 908 ms. Em J:7:30:0.7
  a soma passa de 8272 ms (§40) para 10399 ms; [hipotese] a diferença está quase toda no descascar (7734 contra
  9635 ms), com o mesmo k, então é ruído da máquina e não custo do guloso.
- [juizo] Isso desfaz o único exemplo de "lento para os dois" (M99). A família da teoria L4 continua sem exemplo
  medido neste lab: para quebrar a escada nova, o grafo precisa enganar também a busca local.

## 42. Corrida final com o guloso novo (acréscimo de 2026-11-10)

Pedido do Guilherme: pôr `cliqueBusca` (§41) no worker da escada e rodar a corrida final de novo. Script:
`experimentos/corrida-final.js` com `GULOSO=busca` e `LIMITE=3600000` (`node experimentos/corrida-final.js todos` e a
lista `J:…` das 12 junções da §39). Sem `GULOSO=busca`, o script roda como antes.

| grafo | vencedor | ω | ms agora | ms antes (fonte) | agora ÷ antes |
|---|---|---|---|---|---|
| **J:8:30:0.7** | escada | 72 | **9854** | > 3600006 (§39) | < 0,01 (365,33× melhor) |
| **J:4:50:0.7** | escada | 44 | **1211** | 492959 (§39) | < 0,01 (407,07× melhor) |
| junção 10 Grötzsch | escada | 20 | 31140 | 13267 (§38) | 2,35 |
| junção 12 Grötzsch | escada | 24 | 497504 | 322692 (§38) | 1,54 |
| junção 13 Grötzsch | escada | 26 | 140662 | 118172 (§38) | 1,19 |
| junção 14 Grötzsch | escada | 28 | 310 | 165 (§38) | 1,88 |
| junção 16 Grötzsch | escada | 32 | 233096 | 237935 (§38) | 0,98 |
| G(100,0.85) | busca comum | 24 | 180 | 155 (§38) | 1,16 |

[relato: razões por `node -e`, chat de 2026-11-10. As outras linhas estão na saída `FINAL |` da mesma data: os 17
grafos da §38 dão o mesmo vencedor e o mesmo ω; as junções J dão o vencedor da §39, menos J:8:30:0.7 (antes
ninguém) e J:4:50:0.7 (mesmo vencedor, outra fase). J:4:40:0.5 continua com a busca comum, 6236 ms.]

- **M107.** Os 29 grafos terminam (17 da §38 e 12 junções J). O pior é a junção 12 de Grötzsch, 497504 ms. Nenhum
  grafo medido fica lento para os dois.
- **M108.** O guloso novo acha o mesmo k que o velho em todo grafo da §38 (a coluna "guloso" da saída é igual).
- **M109.** Mesmo assim, algumas junções de Grötzsch ficaram mais lentas: a de 10 foi 2,35× mais lenta. O guloso
  novo custa menos de 1000 ms nesses n (§41), e o resto do caminho é o mesmo. [hipotese] A diferença é carga da
  máquina nesta rodada, não o guloso; não foi conferida.

## 43. A lentidão da junção 10 é do guloso? (acréscimo de 2026-11-10)

Pedido do Guilherme: conferir a M109. Script: `experimentos/corrida-final.js` (`GULOSO=velho|busca LIMITE=600000
node experimentos/corrida-final.js "de 10 Grotzsch sem"`), com as rodadas alternadas: velho, busca, velho, busca...

| rodada | guloso velho, ms | guloso novo, ms |
|---|---|---|
| 1 | 20160 | 20171 |
| 2 | 20290 | 21592 |
| 3 | 22777 | 21414 |
| média | 21076 | 21059 |

[relato: médias e razões por `node -e`, chat de 2026-11-10. Nas 6 rodadas: escada vence, guloso 20, teto 22, nível
1, 0 vivos.]

- **M110.** O guloso não explica a lentidão: média nova ÷ média velha = 1,00, e as 6 rodadas ficam entre 20160 e
  22777 ms. A M109 se confirma na parte "não é o guloso".
- **M111.** O guloso velho também ficou lento: a média é 1,59× os 13267 ms da §38. [hipotese] A máquina está mais
  lenta hoje do que na rodada da §38; o código do caminho velho é o mesmo. Então tempos de dias diferentes não se
  comparam direto; comparar só dentro da mesma rodada.

## 44. Junção de peças com clique camuflado (acréscimo de 2026-11-10)

Pedido do Guilherme: procurar um grafo que engane a busca local (§41) e o descascar juntos. A ideia: junção de t
cópias de `plantado(m, p, s, rng(31))`, peça com clique de s vértices cujo grau foi baixado ao grau médio (camuflado),
sem 20 arestas e rótulos rng(5), como na §39. Scripts: `experimentos/perfil-escada-junta.js` com `PECA=s SO_GULOSO=1
GULOSO=busca` (só o guloso) e `experimentos/corrida-final.js` com `GULOSO=busca` e o argumento `P:t:m:p:s`.

**Guloso contra o teto t·ω(peça)** (`PECA=s SO_GULOSO=1 GULOSO=busca node experimentos/perfil-escada-junta.js t m p`):

| peça | t | n | t·ω(peça) | guloso novo | guloso velho |
|---|---|---|---|---|---|
| plantado(30,0.7,10) | 4 / 8 | 120 / 240 | 40 / 80 | 40 / 79 | 37 / 73 |
| plantado(30,0.7,11) | 4 / 8 | 120 / 240 | 44 / 88 | 44 / 76 | 36 / 66 |
| plantado(40,0.7,11) | 4 / 8 | 160 / 320 | 48 / 96 | 42 / 83 | 40 / 76 |
| plantado(40,0.7,12) | 4 / 8 | 160 / 320 | 52 / 104 | 47 / 90 | 43 / 82 |
| plantado(50,0.7,13) | 4 / 8 | 200 / 400 | 52 / 104 | 43 / 85 | 43 / 83 |
| plantado(40,0.8,14) | 4 / 8 | 160 / 320 | 56 / 112 | 53 / 109 | 50 / 92 |
| plantado(60,0.6,11) | 4 / 8 | 240 / 480 | 44 / 88 | 39 / 74 | 36 / 72 |

**Corrida** (`GULOSO=busca`; limite 600000 ms, menos a última linha, com 3600000 ms):

| grafo | n | vencedor | ω | ms até a prova | nós da busca comum |
|---|---|---|---|---|---|
| P:4:30:0.7:11 | 120 | busca comum | 44 | 47 | 294 |
| P:4:40:0.7:11 | 160 | busca comum | 45 | 6495 | 564679 |
| P:4:50:0.7:13 | 200 | busca comum | 50 | 1854 | 67013 |
| P:4:60:0.6:11 | 240 | busca comum | 44 | 11310 | 547203 |
| P:8:30:0.7:11 | 240 | busca comum | 87 | 106 | 2162 |
| P:8:30:0.7:10 | 240 | busca comum | 79 | 4562 | 145959 |
| P:10:30:0.7:10 | 300 | busca comum | 99 | 19735 | 339280 |
| P:6:40:0.7:11 | 240 | busca comum | 69 | 425645 | 18094388 |
| P:8:40:0.7:12 (10 min) | 320 | ninguém | — | > 600005 | — |
| **P:8:40:0.7:12 (1 h)** | **320** | **busca comum** | **101** | **1886580** | **36743499** |

[relato: as tabelas vêm das saídas `PERFIL |` e `FINAL |` dos dois scripts, chat de 2026-11-10; a razão e a diferença
abaixo, de `node -e` no mesmo chat. Em toda linha da corrida a escada foi interrompida.]

- **M112.** O clique camuflado engana a busca local: em P:8:40:0.7:12 o guloso novo acha 90 e ω = 101, erro de
  11. Com o alvo tão baixo, a escada perde em todas as 10 corridas.
- **M113.** A busca comum não é enganada pelo camuflado: ela vence as 10 e, nos cliques plantados maiores que o
  normal da peça, prova em até 11310 ms. Fica lenta quando a peça tem muitos cliques quase do tamanho máximo
  (s perto do ω natural, p = 0,7, m = 40).
- **M114.** P:8:40:0.7:12 (n = 320) é o grafo mais caro medido neste lab que ainda termina: 1886580 ms, 3,79× a
  junção 12 de Grötzsch da §42. Não é "lento para os dois" no sentido da M99: a busca comum termina em menos de 1 h.
- [juizo] As duas fraquezas agora têm nome. A escada depende do alvo, e o camuflado derruba o alvo. A busca comum
  depende de as cores fecharem, e a junção de sorteados (§39) derruba as cores. Um grafo que tenha as duas coisas
  juntas, peças sorteadas com clique camuflado e muitas cópias, é o candidato natural para a teoria L4.

## 45. Escada que desce do teto (acréscimo de 2026-11-10)

Pedido do Guilherme: a escada não depender do guloso (M112). Script: `experimentos/perfil-escada-junta.js` com
`ESCADA=desce` (`ESCADA=desce [PECA=s] GULOSO=… node experimentos/perfil-escada-junta.js t m p`).

**Como funciona.** Seja U o teto do topo e k o guloso. Para m = U, U−1, …, k+1: descascar de nível 1 com m; se
sobram menos de m vivos, ou se a busca `temClique` (B&B com cores que para no primeiro K_m) não acha K_m nos vivos,
então ω < m e desce; se acha, ω = m. Se chega a k+1 sem achar, ω = k.

**Por que está certo.** Se K é um K_m, cada vértice v de K tem K − v, um K_{m−1}, na vizinhança. Então todo teto
dá ≥ m − 1 ali, e o descascar com m não mata v. Logo todo K_m está nos vivos, e "não há K_m nos vivos" prova
"não há K_m no grafo". Quando acha K_m no passo m, todos os passos acima já provaram ω < m + 1. O guloso só serve
de piso; errar não muda o veredito, só quantos passos a escada dá.

| grafo | n | guloso | teto U | passos | ω | descascar em m = ω | total, ms | antes |
|---|---|---|---|---|---|---|---|---|
| P:4:40:0.7:11 | 160 | 42 (novo) | 47 | 3 | 45 | 89 vivos, 19546 ms | 24497 | busca comum 6495 ms (§44) |
| J:8:30:0.7 | 240 | 69 (velho) | 85 | 14 | 72 | 184 vivos, 263968 ms | 342545 | ninguém em 3600006 ms (§39) |
| **P:8:40:0.7:12** | **320** | **90 (novo)** | **104** | **4** | **101** | 104 vivos, 42121 ms | **76757** | busca comum 1886580 ms (§44) |

[relato: tabela das saídas `PERFIL |`, chat de 2026-11-10; razões e partes de `node -e` no mesmo chat. Nas três, a
busca nos vivos achou K_ω com no máximo 199235 nós e 1664 ms. O ω bate com o da busca comum nos dois grafos em que
ela terminou.]

- **M115.** Em P:8:40:0.7:12 a escada que desce prova ω = 101 em 76757 ms, 24,6× mais rápido que a busca comum
  (1886580 ms, §44), com o guloso errando por 11. É o primeiro grafo deste lab em que a escada vence com o guloso
  errado.
- **M116.** Em J:8:30:0.7 com o guloso velho (erro de 3), ela prova ω = 72 em 342545 ms, mais de 10,5× melhor que a
  corrida da §39. Com o guloso novo (§41) eram 8831 ms; descer custa 38,8× mais quando o guloso erra.
- **M117.** O passo caro é sempre o de m = ω: os vivos ficam muitos e quase ninguém morre. Ele é 77,1% do total em
  J:8:30:0.7 e 54,9% em P:8:40:0.7:12. Os passos com m > ω matam todos e custam de 2567 a 16811 ms cada.
- [juizo] Com isso a escada não tem mais o ponto fraco da M112: o guloso pode errar e ela ainda prova. O custo
  passa a depender de U − ω (quantos passos) e do descascar em m = ω.

## 46. Corrida final com a escada que desce (acréscimo de 2026-11-10)

Pedido do Guilherme: pôr a escada que desce (§45) na corrida final e rodar tudo. Script: `experimentos/corrida-final.js`
com `ESCADA=desce GULOSO=busca LIMITE=3600000` (argumentos `todos`, a lista `J:…` da §39 e a lista `P:…` da §44). No
worker da escada, quando o teto do topo passa de k, o nível 1 + núcleo dá lugar à descida de m = teto até k+1.

**Os 38 grafos terminam.** Mudanças de vencedor ou de custo grande (antes = §42 para os 29 grafos antigos, §44 para os P):

| grafo | n | vencedor agora | ω | ms agora | ms antes | agora ÷ antes |
|---|---|---|---|---|---|---|
| **P:8:40:0.7:12** | 320 | **escada** (guloso 90, 4 passos) | 101 | **112018** | 1886580, busca comum | 16,84× melhor |
| **P:6:40:0.7:11** | 240 | **escada** (guloso 62, 3 passos) | 69 | **169180** | 425645, busca comum | 2,52× melhor |
| J:8:30:0.7 | 240 | escada (13 passos) | 72 | 125245 | 9854 | 12,71× pior |
| J:6:40:0.7 | 240 | escada (21 passos) | 60 | 440829 | 27750 | 15,89× pior |
| J:4:40:0.7 | 160 | escada (14 passos) | 40 | 48745 | 5358 | 9,10× pior |
| junção 12 Grötzsch | 132 | escada (2 passos) | 24 | 941715 | 497504 | 1,89× pior |
| junção 13 Grötzsch | 143 | escada (2 passos) | 26 | 293705 | 140662 | 2,09× pior |
| junção 10 Grötzsch | 110 | escada (2 passos) | 20 | 27415 | 31140 | 0,88 |

[relato: tabela das saídas `FINAL |`, chat de 2026-11-10; razões por `node -e` no mesmo chat. Nos outros 30 grafos o
vencedor e o ω são os de antes; os que provam no nível 0 não passam pela descida.]

- **M118.** Com a descida, a escada passa a vencer os dois grafos de clique camuflado mais caros: P:8:40:0.7:12 em
  112018 ms (16,84× melhor que a busca comum da §44) e P:6:40:0.7:11 em 169180 ms (2,52×). O pior grafo dos 38 é
  agora a junção 12 de Grötzsch, 941715 ms.
- **M119.** Quando o guloso já acerta, descer custa caro: a descida dá teto − k passos, um descascar por passo, onde
  antes bastava um descascar com m = k+1. J:6:40:0.7 vai de 27750 para 440829 ms (21 passos). [hipotese] Nas
  junções de Grötzsch (2 passos) a diferença de 1,89× e 2,09× é a mesma soma de um descascar a mais, e parte é carga
  da máquina (M111).
- [juizo] As duas escadas se completam: a velha é barata quando o guloso acerta; a que desce não depende dele. Um
  híbrido testa m = k+1 primeiro (se 0 vivos, ω = k, como antes) e só desce do teto quando sobra alguém.

## 47. Escada híbrida (acréscimo de 2026-11-10)

Pedido do Guilherme: o híbrido da M119. Script: `experimentos/corrida-final.js` com `ESCADA=hibrido GULOSO=busca
LIMITE=3600000` (os mesmos três argumentos da §46). O worker da escada faz o descascar de nível 1 com m = k+1. Com 0
vivos, ω = k, como na §38. Se sobra alguém, desce dentro do grafo dos vivos S: teto u = min(teto do topo, teto de S),
descascar de S com m = u, …, k+2 e `temClique`; se nenhum acha, testa K_{k+1} em S. Está certo pelo mesmo motivo da
§45: todo K_m com m ≥ k+1 sobrevive ao descascar com k+1, e depois ao descascar de S com m.

**A máquina estava mais lenta nesta rodada.** A busca comum gasta os mesmos nós que na §46, e o tempo dela subiu de
1,69× a 1,81× (G(120,0.8), J:4:40:0.5, P:4:60:0.6:11, P:10:30:0.7:10). Então "agora ÷ antes" perto de 1,7 é empate.

| grafo | caminho da escada | ms agora (§47) | ms com descida pura (§46) | agora ÷ §46 |
|---|---|---|---|---|
| J:8:30:0.7 | nível 1, 0 vivos | 20726 | 125245 | 0,17 |
| J:6:40:0.7 | nível 1, 0 vivos | 58462 | 440829 | 0,13 |
| J:4:40:0.7 | nível 1, 0 vivos | 10224 | 48745 | 0,21 |
| P:8:40:0.7:12 | 320 vivos, desce 4 passos | 189134 | 112018 | 1,69 |
| P:6:40:0.7:11 | 240 vivos, desce 3 passos | 419849 | 169180 | 2,48 |

[relato: tabela das saídas `FINAL |`, chat de 2026-11-10; razões por `node -e` no mesmo chat. Os 38 grafos terminam,
com o mesmo vencedor da §46 e o mesmo ω.]

- **M120.** Onde o guloso acerta, o híbrido volta ao custo de antes: J:6:40:0.7 cai para 0,13 do tempo da descida
  pura, mesmo com a máquina mais lenta.
- **M121.** Onde o guloso erra, o primeiro descascar não mata ninguém (S é o grafo inteiro, 320 e 240 vivos) e o
  teto de S é o mesmo do topo. Em P:8:40:0.7:12 a razão 1,69 é o fator da máquina. Em P:6:40:0.7:11, 2,48 passa do
  fator; [hipotese] a diferença é o descascar a mais com m = k+1 = 63, que não mata nada e testa os 240 vértices.
- **M122.** A escada híbrida ainda vence P:8:40:0.7:12 com folga: 9,97× a busca comum da §44 (1886580 ms), mesmo
  sem descontar o fator da máquina. P:6:40:0.7:11 fica empatado com a busca comum da §44 (razão 1,01).
- [juizo] O híbrido é a melhor escada medida: nunca muito pior que a melhor das duas, e o primeiro descascar custa
  um passo a mais só quando o guloso erra. Os 38 grafos terminam; o pior é a junção 12 de Grötzsch, 740441 ms.

## 48. Híbrido que desiste cedo do primeiro descascar (acréscimo de 2026-11-10)

Pedido do Guilherme: cortar o descascar a mais da M121. Script: `experimentos/corrida-final.js` com `ESCADA=hibrido
GULOSO=busca CEDO_H=10 LIMITE=3600000`. O primeiro descascar (m = k+1) desiste se os 10 primeiros testes não matam
ninguém; aí a escada desce o grafo inteiro de m = teto até k+1, e os descascar da descida rodam sem desistir. Desistir
não muda o veredito: o grafo inteiro contém todo K_m, e a descida até k+1 prova cada m.

**A máquina estava mais rápida nesta rodada.** A busca comum, com os mesmos nós, levou 0,63× e 0,64× o tempo da §47
(P:4:60:0.6:11, J:4:40:0.5; G(120,0.8), com 436 ms, deu 0,88). Fator usado abaixo: 0,64.

| grafo | caminho agora | ms agora (§48) | ms na §47 | agora ÷ §47 | ÷ fator 0,64 |
|---|---|---|---|---|---|
| P:6:40:0.7:11 | desistiu, desce 3 | 198305 | 419849 | 0,47 | 0,74 |
| P:8:40:0.7:12 | desistiu, desce 4 | 128619 | 189134 | 0,68 | 1,07 |
| J:4:40:0.7 | nível 1, 0 vivos | 5452 | 10224 | 0,53 | — |
| J:6:40:0.7 | nível 1, 0 vivos | 37256 | 58462 | 0,64 | — |
| J:8:30:0.7 | nível 1, 0 vivos | 13059 | 20726 | 0,63 | — |
| J:6:40:0.5 | nível 1, 0 vivos | 23450 | 38176 | 0,61 | — |
| **junção 10 Grötzsch** | **desistiu por engano, desce 2** | **45851** | 20309 | **2,26** | **3,56** |
| junção 12 Grötzsch | nível 1, 0 vivos | 489752 | 740441 | 0,66 | — |
| junção 13 Grötzsch | nível 1, 0 vivos | 172728 | 232872 | 0,74 | — |

[relato: tabela das saídas `FINAL |`, chat de 2026-11-10; razões e fator por `node -e` no mesmo chat. Os 12 grafos
dão o mesmo vencedor e o mesmo ω da §47.]

- **M123.** Em P:6:40:0.7:11 desistir cedo corta o passo a mais: 0,74 do tempo da §47 depois de descontar a máquina.
  Em P:8:40:0.7:12 não muda nada (1,07): ali o descascar com k+1 já era barato.
- **M124.** Nos grafos em que o guloso acerta e o nível 1 mata, a razão fica no fator da máquina (0,53 a 0,74): o
  desistir cedo não dispara, porque alguém morre nos 10 primeiros testes.
- **M125.** Na junção 10 de Grötzsch ele desiste por engano, como na §37: os 10 primeiros testes não matam, mas o
  nível 1 inteiro mataria todos. A conta fica certa (ω = 20), mas o custo sobe 3,56× depois de descontar a máquina.
  O estrago é muito menor que na §37 (106×), porque desistir agora leva à descida e não à busca comum inteira.
- [juizo] É troca, não ganho limpo: ganha 26% num camuflado e perde 3,56× numa junção de Grötzsch. Pelo critério do
  pior caso, `CEDO_H` fica desligado por padrão; o híbrido da §47 segue como a escada de referência.

## 49. Sinal para pular o primeiro descascar: a folga do teto (acréscimo de 2026-11-10)

Pedido do Guilherme: um sinal melhor que "10 testes sem morte" (M125). Script: `experimentos/corrida-final.js`.

**Medida.** `GULOSO=busca SINAL=20 node experimentos/corrida-final.js …` imprime, para os 20 primeiros vértices,
a folga teto(N(v)) − k do descascar com m = k+1 (o vértice morre se a folga é < 0). [relato: saídas `SINAL |`, chat
de 2026-11-10.]

| grafo | guloso | folgas dos 20 primeiros | menor | nível 1 mata? (§47) |
|---|---|---|---|---|
| junção 8 Grötzsch | 16 | 1 a 3, um −1 | −1 | — (busca comum vence) |
| junção 10 Grötzsch | 20 | 0 a 2, três −1 (o primeiro no 12º) | −1 | sim |
| junção 12 Grötzsch | 24 | 1 a 3, cinco −1 | −1 | sim |
| junção 13 Grötzsch | 26 | 1 a 2, quatro −1 | −1 | sim |
| J:4:30:0.7 | 36 | 2 a 4, dois −1 | −1 | sim |
| J:8:30:0.7 | 72 | 7 a 11, seis −1 | −1 | sim |
| J:4:40:0.7 | 40 | 7 a 12, doze < 0 | −2 | sim |
| J:6:40:0.7 | 60 | 16 a 19, oito −1 | −1 | sim |
| J:6:40:0.5 | 41 | 0 a 1, sete < 0 | −2 | sim |
| **P:6:40:0.7:11** | 62 | **4 a 8** | **4** | **não** |
| **P:8:40:0.7:12** | 90 | **8 a 13** | **8** | **não** |
| P:4:40:0.7:11 | 42 | 0 a 10, um −1 (o 20º) | −1 | — (busca comum vence) |

**Regra.** `CEDO_H=20 FOLGA_H=4`: o primeiro descascar do híbrido só desiste se os 20 primeiros testes não matam
ninguém **e** a menor folga deles é ≥ 4. Com `FOLGA_H=0` é o CEDO de antes. Desistir continua sem mudar o veredito
(§48).

**Corrida** (`ESCADA=hibrido GULOSO=busca CEDO_H=20 FOLGA_H=4 LIMITE=3600000`, os 12 grafos da §48). A busca comum
levou 1,14× e 1,09× o tempo da §47 com os mesmos nós (P:4:60:0.6:11, J:4:40:0.5); fator médio 1,12.

| grafo | caminho | ms agora | ms na §47 | ÷ §47 | ÷ §47 ÷ 1,12 |
|---|---|---|---|---|---|
| P:6:40:0.7:11 | desistiu, desce 3 | 364799 | 419849 | 0,87 | 0,78 |
| P:8:40:0.7:12 | desistiu, desce 4 | 239995 | 189134 | 1,27 | 1,14 |
| J:4:40:0.7 | nível 1, 0 vivos | 11651 | 10224 | 1,14 | 1,02 |
| J:6:40:0.7 | nível 1, 0 vivos | 68184 | 58462 | 1,17 | 1,04 |
| J:8:30:0.7 | nível 1, 0 vivos | 23626 | 20726 | 1,14 | 1,02 |
| J:6:40:0.5 | nível 1, 0 vivos | 45137 | 38176 | 1,18 | 1,06 |
| junção 10 Grötzsch | **nível 1, 0 vivos** | 33898 | 20309 | 1,67 | 1,50 |
| junção 12 Grötzsch | nível 1, 0 vivos | 861007 | 740441 | 1,16 | 1,04 |
| junção 13 Grötzsch | nível 1, 0 vivos | 277173 | 232872 | 1,19 | 1,07 |

[relato: saídas `FINAL |` e razões por `node -e`, chat de 2026-11-10. Mesmo vencedor e mesmo ω da §47 nos 12.]

- **M126.** Nestes 12 grafos a folga separa os dois casos sem erro: nos dois camuflados a menor folga é 4 e 8 e
  ninguém morre; em todos os outros alguém morre nos 20 primeiros testes. Com a regra, a junção 10 de Grötzsch não
  desiste mais (o engano da M125 some) e os dois camuflados desistem.
- **M127.** O ganho medido é pequeno: 0,78 em P:6:40:0.7:11 depois de descontar a máquina; P:8:40:0.7:12 dá 1,14. Os
  grafos que seguem o caminho de antes ficam entre 1,02 e 1,07. A junção 10 dá 1,50 com o mesmo caminho da §47;
  [hipotese] é ruído: o tempo dela já variou de 20160 a 31140 ms nas §42, §43, §46 e §47.
- [juizo] O sinal é bom (zero enganos em 12) e barato (usa testes que o descascar faz de qualquer jeito), mas 12
  grafos não provam que ele nunca engana. Fica como opção; o híbrido da §47 segue sendo a referência até haver uma
  família que tente enganar a folga.

## 50. Enganar a folga trocando rótulos (acréscimo de 2026-11-11)

Pedido do Guilherme: montar um grafo que engane a regra da §49. Como o descascar testa os vértices na ordem dos
rótulos, o adversário escolhe os rótulos. Script: `experimentos/corrida-final.js` com `REORDENA=4`: mede a folga de
todo vértice, põe primeiro os de folga ≥ 4 e, como o teto depende dos rótulos (desempates), repete até 8 vezes: mede
os 20 primeiros nos rótulos novos e manda para o fim os de folga < 4. É o mesmo grafo, com outros rótulos.
`experimentos/perfil-escada-junta.js` ganhou a mesma opção.

| grafo, rótulos trocados | voltas até os 20 primeiros terem folga ≥ 4 | com a regra (`CEDO_H=20 FOLGA_H=4`) | sem a regra |
|---|---|---|---|
| J:4:40:0.7 | 2 (folgas 9 a 13) | desistiu, desce 13: **99151 ms** | nível 1, 0 vivos: 11021 ms |
| J:8:30:0.7 | 2 (folgas 9 a 11) | **ninguém em 3600010 ms** | **ninguém em 3600006 ms** |
| J:6:40:0.7 | não chegou em 8 | nível 0: 1321 ms | nível 0: 1250 ms |

[relato: saídas `REORDENA |` e `FINAL |`, chat de 2026-11-11, `ESCADA=hibrido GULOSO=busca REORDENA=4 LIMITE=3600000`;
razão por `node -e` no mesmo chat. Os ω que terminam batem com os da §47.]

**Perfil de J:8:30:0.7 com rótulos trocados** (`GULOSO=busca REORDENA=4 node experimentos/perfil-escada-junta.js 8 30
0.7`, uma thread): guloso 72 (o mesmo dos rótulos originais), e o descascar com m = 73 **mata só 2 dos 240** em 35237 ms
(duas rodadas). Com os rótulos originais, o mesmo descascar matava todos (§41). Com 238 vivos, o caminho cai na busca
comum em quase o grafo inteiro, que já passava de 1 h (§39). [relato: saída `PERFIL |`, chat de 2026-11-11; o
processo foi encerrado com código 4 durante a busca no núcleo, depois da linha do descascar.]

- **M128.** A regra da folga se engana com rótulos escolhidos: em J:4:40:0.7 ela desiste e a escada fica 9,00× mais
  lenta que sem a regra. O sinal da §49 depende dos rótulos, e o adversário escolhe os rótulos.
- **M129.** Mais grave: **o teto da escada depende dos rótulos**. Em J:8:30:0.7, só trocar os rótulos faz o descascar
  de nível 1 passar de "mata todos" para "mata 2 de 240", sem regra nenhuma. O mesmo grafo fica lento para os dois
  (híbrido e busca comum) por mais de 1 h. É um segundo exemplo medido do que a teoria L4 prevê, e o primeiro feito só
  de rótulos.
- **M130.** O efeito vai para os dois lados: em J:6:40:0.7 os rótulos trocados deixaram o teto do topo igual a ω e a
  prova sai no nível 0, em 1250 ms, contra 58462 ms na §47.
- [juizo] Pelo critério do pior caso, um teto que muda com os rótulos é uma fraqueza de método, não ruído: o pior caso
  é o pior rótulo. A regra da §49 fica descartada. O caminho é tornar o teto menos sensível à ordem (rodar a escada em
  mais de uma ordem e ficar com o menor, ou desempatar por algo do grafo e não do rótulo).

## 51. Teto como mínimo em três ordens (acréscimo de 2026-11-11)

Pedido do Guilherme: deixar o teto menos sensível aos rótulos (M129). Script: `experimentos/corrida-final.js` com
`ORDENS=3`: o teto do topo e o de cada vizinhança no descascar viram o menor entre `tPartido3` na ordem dada e em 2
ordens sorteadas (rng(97) a cada chamada), parando assim que um já basta. Cada ordem dá um teto válido, então o menor
também é. Os testes de aresta (nível 2) e o teto dos vivos no híbrido não mudaram.

**O grafo da §50** (`ESCADA=hibrido GULOSO=busca ORDENS=3`, chat de 2026-11-11): J:8:30:0.7 com rótulos trocados
(`REORDENA=4`) sai em **82959 ms** (teto 83, nível 1, 0 vivos); antes, ninguém em 3600006 ms. Com os rótulos originais:
25095 ms, teto 80.

**Os 38 grafos e dois de rótulos trocados** (`ESCADA=hibrido GULOSO=busca ORDENS=3 LIMITE=3600000`). A busca comum,
com os mesmos nós, levou de 1,03× a 1,11× o tempo da §47; a máquina estava quase igual.

| grafo | caminho agora | ms agora | ms na §47 | ÷ §47 |
|---|---|---|---|---|
| junção 12 Grötzsch | **nível 0** (teto 24) | 18880 | 740441 | **0,03** |
| junção 13 Grötzsch | **nível 0** (teto 26) | 2963 | 232872 | **0,01** |
| J:6:40:0.7 | **nível 0** (teto 60) | 4034 | 58462 | 0,07 |
| J:6:40:0.5 | **nível 0** (teto 41) | 5127 | 38176 | 0,13 |
| junção 10 Grötzsch | nível 1, 0 vivos | 13363 | 20309 | 0,66 |
| junção 16 Grötzsch | nível 0 | 512730 | 506244 | 1,01 |
| J:8:30:0.7 | nível 1, 0 vivos (teto 80) | 26529 | 20726 | 1,28 |
| **P:8:40:0.7:12** | 320 vivos, desce 4 | **1052609** | 189134 | **5,57** |
| **P:6:40:0.7:11** | busca comum vence | **934872** | 419849 (escada) | **2,23** |
| J:4:40:0.7, rótulos trocados | nível 0 (teto 40) | 847 | — | — |
| J:6:40:0.7, rótulos trocados | nível 0 (teto 60) | 4288 | — | — |

[relato: saídas `FINAL |` e `REORDENA |` e razões por `node -e`, chat de 2026-11-11. Os 38 dão o mesmo ω de antes. A
junção 8 de Grötzsch agora é vencida pela escada no nível 0 (718 ms). Em P:6:40:0.7:11 a busca comum gastou os mesmos
18094388 nós da §44, mas levou 934872 ms contra 425645; [hipotese] a thread da escada, mais pesada com 3 ordens,
dividiu a máquina com ela.]

- **M131.** Três ordens fecham o teto em muitas junções: as junções 12 e 13 de Grötzsch e J:6:40:0.7 e J:6:40:0.5
  passam a provar no nível 0, de 0,01 a 0,13 do tempo da §47. O grafo travado da §50 sai em 82959 ms.
- **M132.** [nota de 2026-11-11: o 5,57× compara sessões diferentes e o 189134 não se repete; no mesmo dia a piora é
  de 1,64× a 1,86× — ver M136.] O pior caso piorou: nos camuflados a escada desce com o descascar inteiro, e cada vértice que sobrevive
  paga 3 tetos. P:8:40:0.7:12 vai de 189134 para 1052609 ms (5,57×), o maior tempo dos 38. Em P:6:40:0.7:11 a escada
  deixa de vencer.
- [juizo] As ordens extras ajudam onde o teto decide (topo, primeiro descascar) e atrapalham onde ninguém morre
  (descida nos camuflados). O próximo ajuste é usar 3 ordens só no topo e no primeiro descascar, e 1 ordem na
  descida. As ordens vêm de rng(97) fixo, então um adversário que conhece o método ainda escolhe rótulos contra elas;
  só ordens sorteadas de verdade a cada rodada dão garantia em média, não no pior caso.

## 52. Três ordens só no começo (acréscimo de 2026-11-11)

Pedido do Guilherme: 3 ordens só no topo e no primeiro descascar, 1 na descida (M132). Script:
`experimentos/corrida-final.js` com `ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 LIMITE=3600000` (os 38
grafos e, com `REORDENA=4`, J:8:30:0.7 e J:4:40:0.7). A busca comum, com os mesmos nós, levou 0,93× e 0,96× o tempo
da §51 (P:10:30:0.7:10, J:4:40:0.5): máquina quase igual.

| grafo | caminho | ms agora | ms na §51 | ÷ §51 |
|---|---|---|---|---|
| **P:8:40:0.7:12** | 320 vivos, desce 4 | **1021513** | 1052609 | **0,97** |
| P:6:40:0.7:11 | busca comum vence | 969090 | 934872 | 1,04 |
| junção 12 Grötzsch | nível 0 | 21115 | 18880 | 1,12 |
| J:6:40:0.7 | nível 0 | 4365 | 4034 | 1,08 |
| J:8:30:0.7, rótulos trocados | nível 1, 0 vivos | 121240 | 82959 | 1,46 |

[relato: saídas `FINAL |` e razões por `node -e`, chat de 2026-11-11. Os 38 dão o mesmo vencedor e o mesmo ω da §51.
J:4:40:0.7 com rótulos trocados: nível 0, 1633 ms.]

- **M133.** [nota de 2026-11-11: confirmado por fase na M135.] Uma ordem na descida não desfaz a piora da M132: P:8:40:0.7:12 fica em 0,97 do tempo da §51. Então o
  custo extra não está na descida; [hipotese] está no primeiro descascar com m = k+1, em que os 320 vértices
  sobrevivem e cada um paga os 3 tetos inteiros (nenhum chega ao alvo, então nenhum para cedo). Não foi medido por fase.
- **M134.** Os ganhos da §51 ficam (junção 12 de Grötzsch e J:6:40:0.7 no nível 0). J:8:30:0.7 com rótulos trocados
  segue o mesmo caminho da §51 e dá 1,46; [hipotese] é ruído, já que o caminho e as ordens do primeiro descascar são os
  mesmos.
- [juizo] O pior caso dos 38 continua sendo P:8:40:0.7:12, perto de 1 milhão de ms, contra 189134 ms com 1 ordem
  (§47). A troca é a mesma da §51: 3 ordens salvam os grafos de rótulo ruim e pesam nos camuflados.

## 53. Onde P:8:40:0.7:12 gasta o tempo, e quanto o tempo varia (acréscimo de 2026-11-11)

Pedido do Guilherme: medir por fase (M133). Script: `experimentos/corrida-final.js`, que agora imprime no híbrido o
tempo até o teto, o do primeiro descascar e o total; `SO_ESC=1` roda só a escada, sem a thread da busca comum.
Comando: `ESCADA=hibrido GULOSO=busca [SO_ESC=1] ORDENS=… node experimentos/corrida-final.js P:8:40:0.7:12`.

| rodada (mesmo dia) | até o teto, ms | primeiro descascar, ms | total, ms |
|---|---|---|---|
| 1 ordem, só escada | 6717 | 298628 | 501287 |
| 3 ordens (1 na descida), só escada | 6796 | 692695 | 821751 |
| 1 ordem, corrida | 4069 | 213652 | 418592 |
| 1 ordem, só escada, de novo | 3957 | 221472 | 441964 |
| **script da §47** (`git show 22960899:…/corrida-final.js`), corrida | — | — | **462818** |

[relato: saídas `FINAL |` e razões por `node -e`, chat de 2026-11-11. O ω é 101 em todas, com guloso 90, teto 104, 320
vivos e 4 passos de descida.]

- **M135.** O primeiro descascar é a fase cara: com 1 ordem, de 213652 a 298628 ms, cerca de metade do total. Com 3
  ordens ele custa de 2,32× a 3,13× mais, e o total sobe de 1,64× a 1,86×. É menos que o 5,57× da M132.
- **M136.** O 5,57× da M132 e o 0,97 da M133 se comparavam com os 189134 ms da §47, e **esse número não se repete**:
  o próprio script da §47, rodado hoje, dá 462818 ms (2,45×). Com o código de hoje e 1 ordem, três rodadas dão de
  418592 a 501287 ms. A referência da busca comum, no mesmo dia, estava mais rápida que na §47 (J:4:40:0.5 em 9842 ms
  contra 12706). [hipotese] O tempo da escada neste grafo varia muito de uma sessão para outra, por algo da máquina que
  a busca comum não sente (memória, coletor de lixo); não foi medido.
- **Correção das M132 e M133.** A piora real das 3 ordens em P:8:40:0.7:12 é de 1,64× a 1,86× (mesmo dia), não 5,57×.
  A conclusão da §52 (o custo extra está no primeiro descascar, não na descida) se confirma.
- [juizo] Daqui em diante, comparação de tempo da escada só vale dentro da mesma sessão, com o caso de referência
  rodado junto. Os números das §47 a §52 que comparam sessões diferentes ficam como pistas.

## 54. Ordens extras que se desligam sozinhas (acréscimo de 2026-11-11)

Pedido do Guilherme: baratear as 3 ordens no primeiro descascar (M135). Script: `experimentos/corrida-final.js`.

**A ideia da M135 não serve.** `GULOSO=busca ORDENS=3 SINAL=30` imprime, para os 30 primeiros vértices, "folga em 1
ordem / folga no mínimo das 3". [relato: saídas `SINAL |`, chat de 2026-11-11.]

| grafo | o que as ordens extras fazem nos 30 primeiros |
|---|---|
| J:8:30:0.7 | vértices com folga 10 numa ordem caem para −1 (morrem) com 3 ordens |
| J:8:30:0.7, rótulos trocados | baixam de 1 a 4 em quase todo vértice (folgas de 9–11 para 6–10) |
| P:8:40:0.7:12 | baixam 0, 1 ou 2; quase sempre 0 |
| P:6:40:0.7:11 | baixam 0, 1 ou 2; quase sempre 0 |

Folga grande na primeira ordem não diz que as extras são inúteis: em J:8:30:0.7 é justo aí que elas matam. O que separa
os casos é **quanto as extras baixam**, não a folga.

**Regra.** `ADAPTA=20`: no descascar, depois de 20 testes da rodada 1, se as ordens extras baixaram o teto em média
menos de 1, elas se desligam até o fim daquele descascar. O teto do topo não muda.

**Mesma sessão, só a escada** (`ESCADA=hibrido GULOSO=busca SO_ESC=1 LIMITE=3600000`):

| grafo | 1 ordem | 3 ordens (1 na descida) | 3 ordens + `ADAPTA=20` | 3 ÷ 1 | adapta ÷ 1 |
|---|---|---|---|---|---|
| P:8:40:0.7:12 | 547004 | 1099653 | **506416** | 2,01 | **0,93** |
| P:6:40:0.7:11 | 561198 | 1017144 | **582485** | 1,81 | **1,04** |
| J:8:30:0.7 | 15564 | 20529 | 20565 | 1,32 | 1,32 |
| J:8:30:0.7, rótulos trocados | **ninguém em 3600014** | 146520 | **149940** | — | — |
| junção 12 Grötzsch | — | — | 15855 (nível 0, teto 24) | — | — |

[relato: saídas `FINAL |` e razões por `node -e`, chat de 2026-11-11; tempos em ms, total da escada. Mesmo ω em
todas. A linha da junção 12 de Grötzsch nas três configurações falhou por erro meu de aspas no shell (o argumento foi
partido e rodou outro grafo); só a configuração com `ADAPTA=20` foi refeita. Com 1 ordem ela leva 740441 ms (§47,
outra sessão).]

- **M137.** Com `ADAPTA=20`, os camuflados voltam ao custo de 1 ordem (0,93 e 1,04 na mesma sessão), e o grafo de
  rótulos trocados da §50 continua saindo (149940 ms, 1,02 do tempo com 3 ordens sempre ligadas). A junção 12 de
  Grötzsch segue no nível 0, porque o teto do topo não se adapta.
- **M138.** O custo que fica é o de J:8:30:0.7 com rótulos originais: 3 ordens custam 1,32× ali, e a regra não desliga,
  porque as extras baixam muito o teto (e matam vértices). O teto do topo cai de 85 para 80, mas o caminho é o mesmo.
- [juizo] `ORDENS=3 ORDENS_DESCE=1 ADAPTA=20` é a melhor escada medida até aqui: nenhum dos grafos testados fica mais
  de 1,32× pior que com 1 ordem, e o grafo que travava com 1 ordem sai. A regra olha só os 20 primeiros testes; um
  adversário pode pôr na frente vértices em que as extras não ajudam, como fez na §50. Isso não foi testado.

## 55. Os 38 grafos: 1 ordem contra ordens que se adaptam (acréscimo de 2026-11-11)

Pedido do Guilherme: rodar os 38 grafos com `ORDENS=3 ORDENS_DESCE=1 ADAPTA=20` e, na mesma sessão, com 1 ordem. Script:
`experimentos/corrida-final.js` (`ESCADA=hibrido GULOSO=busca LIMITE=3600000`), corrida completa (as duas threads), as
duas configurações alternadas por família: `todos`, a lista `J:…` da §39 e a lista `P:…` da §44. Tabela montada de
saída por um script de scratchpad que lê as linhas `FINAL |`; razões por ele mesmo, chat de 2026-11-11.

**Os 38 terminam nas duas, com o mesmo ω.** O que muda:

| grafo | vencedor (1 ordem → adapta) | 1 ordem, ms | adapta, ms | adapta ÷ 1 ordem |
|---|---|---|---|---|
| junção 12 Grötzsch | escada → escada, nível 0 | **747535** | 17046 | **0,02** |
| junção 13 Grötzsch | escada → escada, nível 0 | 219690 | 2765 | 0,01 |
| J:6:40:0.7 | escada → escada, nível 0 | 54743 | 3672 | 0,07 |
| J:6:40:0.5 | escada → escada, nível 0 | 36112 | 4206 | 0,12 |
| junção 10 Grötzsch | escada → escada | 30943 | 11686 | 0,38 |
| junção 8 Grötzsch | busca comum → escada, nível 0 | 834 | 431 | 0,52 |
| junção 16 Grötzsch | escada → escada | 466451 | 474682 | 1,02 |
| P:6:40:0.7:11 | escada → escada | 505848 | **513071** | 1,01 |
| P:8:40:0.7:12 | escada → escada | 430142 | 455149 | 1,06 |
| junção 14 Grötzsch | escada → escada | 545 | 729 | 1,34 |

Nos outros 28 a razão fica entre 0,84 e 1,28 e o vencedor é o mesmo.

- **M139.** Com as ordens que se adaptam, nenhum dos 38 fica mais de 1,34× mais lento que com 1 ordem (o 1,34 é na junção
  14 de Grötzsch, de 545 para 729 ms). Seis ficam de 1,9× a 79× mais rápidos (`node -e`: 834/431 e 219690/2765), e a junção 8 de Grötzsch passa a ser vencida
  pela escada.
- **M140.** O pior caso dos 38 cai de 747535 ms (junção 12 de Grötzsch, 1 ordem) para 513071 ms (P:6:40:0.7:11, adapta):
  0,69. Somando o grafo de rótulos trocados da §50, que com 1 ordem não termina em 1 h, a queda do pior caso é maior.
- [juizo] `ORDENS=3 ORDENS_DESCE=1 ADAPTA=20` passa a ser a escada de referência no lugar do híbrido da §47. O pior caso
  agora são os camuflados, por volta de 500000 ms, e quase todo o custo deles está no primeiro descascar (M135).

## 56. A descida como terceira thread da corrida (acréscimo de 2026-11-12)

Pedido do Guilherme: baratear o primeiro descascar nos camuflados (M140).

**Busca local mais forte não resolve.** `INICIOS=… PASSOS=… PECA=s SO_GULOSO=1 GULOSO=busca node
experimentos/perfil-escada-junta.js t 40 0.7`: em P:8:40:0.7:12 o guloso vai de 90 (10 inícios) a 91 (50 inícios), com
ω = 101; em P:6:40:0.7:11 fica em 62 em todas, com ω = 69. Passar de 5000 para 50000 passos não muda nada nem o tempo:
a busca para antes, sem vizinho para pôr nem para trocar fora do tabu. [relato: saídas `PERFIL |`, chat de 2026-11-11.]

**Terceira thread.** `experimentos/corrida-final.js` com `DESCE_JUNTO=1` põe na corrida, além da busca comum e da
escada híbrida, a escada que desce do teto (§45), que não faz o primeiro descascar. Ganha a primeira que prova. A
máquina tem 12 processadores lógicos (`node -e` com `os.cpus()`, Intel i5-13420H).

**Os 38 grafos na mesma sessão** (`ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LIMITE=3600000`,
alternando por família 2 threads e 3 threads; tabela por script de scratchpad que lê as linhas `FINAL |`, chat de
2026-11-12). Os 38 terminam nas duas, com o mesmo ω.

| grafo | 2 threads: vencedor, ms | 3 threads: vencedor, ms | 3 ÷ 2 |
|---|---|---|---|
| **P:6:40:0.7:11** | escada, **644956** | **descida**, 301124 | **0,47** |
| **P:8:40:0.7:12** | escada, 470958 | **descida**, 211138 | **0,45** |
| junção 16 Grötzsch | escada, 516137 | escada, **589817** | 1,14 |
| junção 12 Grötzsch | escada, 12416 | escada, 22387 | 1,80 |
| junção 13 Grötzsch | escada, 2123 | escada, 3656 | 1,72 |
| junção 10 Grötzsch | escada, 9183 | escada, 15368 | 1,67 |
| junção 15 Grötzsch | escada, 1629 | escada, 2629 | 1,61 |
| junção 14 Grötzsch | escada, 517 | escada, 1089 | 2,11 |

Nos outros 30 a razão fica entre 0,72 e 1,24; em 8 deles a descida vence por pouco, quase sempre no nível 0.

- **M141.** A descida em paralelo corta o tempo dos dois camuflados para menos da metade (0,45 e 0,47): ela não paga o
  primeiro descascar, que não mata ninguém ali.
- **M142.** O pior caso dos 38 cai de 644956 ms (P:6:40:0.7:11, 2 threads) para 589817 ms (junção 16 de Grötzsch, 3
  threads): 0,91. Os camuflados deixam de ser o pior caso.
- **M143.** [nota de 2026-11-12: na mesma sessão o custo é de 1,13× a 1,25× — ver M145.] As junções de Grötzsch ficam de 1,14× a 2,11× mais lentas com 3 threads, sem mudar de vencedor nem de
  caminho. Nelas a escada e a descida calculam o mesmo teto do topo, que é quase todo o trabalho. [hipotese] As threads
  dividem recursos da máquina (o i5-13420H tem núcleos de dois tipos e 12 processadores lógicos); não foi medido.
- [juizo] A terceira thread troca até 2,11× nas junções de Grötzsch por 2× nos camuflados, e baixa o pior caso. Fica
  como configuração de referência: `DESCE_JUNTO=1` com a escada da §55.

## 57. Teto do topo numa thread só, e o custo real da terceira thread (acréscimo de 2026-11-12)

Pedido do Guilherme: calcular o teto do topo uma vez e passar para as duas escadas (M143). Script:
`experimentos/corrida-final.js` com `TETO_UNICO=1` (junto de `DESCE_JUNTO=1`): uma thread "teto" calcula guloso e teto
do topo e só então lança a escada e a descida com esses valores. Comandos com `ESCADA=hibrido GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 LIMITE=3600000`; tabelas por script de scratchpad que lê as linhas `FINAL |`, chat de 2026-11-12.

**Teto uma vez contra duas** (3 threads, mesma sessão, alternado por lista):

| grafo | teto duas vezes, ms | teto uma vez, ms | uma ÷ duas |
|---|---|---|---|
| junção 16 Grötzsch | 235819 | 220073 | 0,93 |
| junção 12 Grötzsch | 9242 | 7874 | 0,85 |
| junção 10 Grötzsch | 6415 | 7646 | 1,19 |
| P:6:40:0.7:11 | 166078 | 152479 | 0,92 |
| P:8:40:0.7:12 | 100145 | 105550 | 1,05 |

Nos outros 8 (as demais junções de Grötzsch, J:6:40:0.7, J:8:30:0.7, J:6:40:0.5) fica entre 0,81 e 1,03.

**2 threads contra 3, de novo, na mesma sessão** (junções de Grötzsch; `DESCE_JUNTO=1` ou não):

| grafo | 2 threads, ms | 3 threads, ms | 3 ÷ 2 |
|---|---|---|---|
| junção 16 Grötzsch | 208269 | 243632 | 1,17 |
| junção 12 Grötzsch | 6927 | 8031 | 1,16 |
| junção 10 Grötzsch | 5470 | 6196 | 1,13 |
| junção 15 Grötzsch | 785 | 954 | 1,22 |
| junção pura de 10 | 151 | 188 | 1,25 |

[relato: as outras três junções de Grötzsch dão 0,85, 1,15 e 1,17. Os ω são os de sempre.]

- **M144.** Calcular o teto do topo uma vez não traz ganho que se separe do ruído: de 0,81 a 1,19.
- **M145.** Medido na mesma sessão, a terceira thread custa de 1,13× a 1,25× nas junções de Grötzsch, não de 1,14× a
  2,11× como na M143. Nesta sessão a máquina estava muito mais rápida: a junção 16 levou 208269 ms com 2 threads,
  contra 516137 ms na §56.
- **Nota na M143.** O 1,14× a 2,11× da M143 juntou o custo da thread com a variação entre as duas listas rodadas em
  momentos diferentes. O custo medido é o da M145.
- [juizo] A corrida de 3 threads (`DESCE_JUNTO=1`) segue como referência, agora com custo de até 1,25× nas junções de
  Grötzsch e ganho de 2× nos camuflados. `TETO_UNICO` fica como opção.

## 58. Escada em largura no topo (acréscimo de 2026-11-12)

Pedido do Guilherme: medir onde o teto do pior caso, a junção 16 de Grötzsch, gasta o tempo. A §32 já tinha a resposta
para a ordem dos rótulos: o teto 32 só sai no degrau r = 10, que levou 166684 ms dos 203078 ms até ali.

**Outras ordens chegam antes.** `GULOSO=busca DEGRAUS=9 ORDENS_TESTE=8 node experimentos/corrida-final.js "de 16
Grotzsch"` imprime o teto e os ms de cada degrau em 8 ordens (a dos rótulos e 7 sorteadas com rng(97)). [relato: saída
`DEGRAUS |`, chat de 2026-11-12.]

| ordem | teto em r = 4, 6, 8 | chega a 32 em |
|---|---|---|
| 0 (rótulos) | 38, 36, 34 | não até r = 9 (r = 9 sozinho: 28427 ms) |
| 2 | 36, **32** | **r = 6** (673 ms nesse degrau) |
| 3 | 34, 34, **32** | r = 8 (13191 ms nesse degrau) |
| 7 | 34, **32** | **r = 6** (542 ms nesse degrau) |
| 1, 4, 5, 6 | 34 a 38 | não até r = 9 |

**Escada em largura.** `experimentos/corrida-final.js` com `LARGURA=Q`: no topo, a chamada da escada no grafo inteiro
(dentro de `tPartido3`) vira `escadaLargura`: Q ordens, todas sobem r juntas, e para quando alguma chega a ≤ alvo.
Cada ordem segue as paradas da escada. O teto continua válido, porque cada ordem dá um teto válido.

**Os 38 grafos e J:8:30:0.7 com rótulos trocados na mesma sessão** (`ESCADA=hibrido GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 DESCE_JUNTO=1 LIMITE=3600000`, com e sem `LARGURA=8`, alternado por lista; tabela por script de
scratchpad que lê as linhas `FINAL |`):

| grafo | sem largura: vencedor, ms | `LARGURA=8`: vencedor, ms | com ÷ sem |
|---|---|---|---|
| **junção 16 Grötzsch** | escada, **298426** | escada, **4832** | **0,02** |
| junção 12 Grötzsch | descida, 10965 | descida, 545 | 0,05 |
| J:4:40:0.7 | escada, 5574 | escada, 1315 | 0,24 |
| P:8:40:0.7:12 | descida, 134875 | descida, 104361 | 0,77 |
| P:6:40:0.7:11 | descida, 188868 | descida, **148148** | 0,78 |
| J:4:50:0.7 | descida, 1469 | escada, 3843 | **2,62** |
| J:4:60:0.6 | descida, 1630 | escada, 5696 | **3,49** |

Nos outros 32 a razão fica entre 0,77 e 1,33. O ω é o mesmo em todos.

- **M146.** A escada em largura leva a junção 16 de Grötzsch de 298426 ms para 4832 ms, 61,76× menos (`node -e`, chat de
  2026-11-12). O teto do topo depende da ordem também no topo, e subir as ordens juntas acha a ordem boa sem pagar os
  degraus altos da ordem ruim.
- **M147.** O pior caso dos 39 cai de 298426 ms para 148148 ms (P:6:40:0.7:11): 0,50.
- **M148.** O custo: quando a ordem dos rótulos já chegaria ao alvo num degrau barato, a largura paga os degraus baixos
  das 8 ordens antes. J:4:60:0.6 fica 3,49× e J:4:50:0.7 2,62× mais lentos, os dois na casa de poucos segundos.
  [hipotese] O teto de pior caso dessa troca é de Q vezes o custo da ordem boa até o degrau em que ela para; não foi
  provado.
- [juizo] Pelo critério do pior caso, `LARGURA=8` entra na configuração de referência: troca até 3,49× em grafos de
  poucos segundos por 61,76× no pior grafo.

## 59. Onde a descida gasta nos camuflados (acréscimo de 2026-11-13)

Pedido do Guilherme: medir por passo a descida nos camuflados, o pior caso da §58. Script: `experimentos/corrida-final.js`,
que agora imprime, por passo da descida, os ms do descascar, os vivos e o custo de `temClique` nos vivos. Comando:
`ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 DESCE_JUNTO=1 LARGURA=8 SO_ESC=1 node
experimentos/corrida-final.js P:6:40:0.7:11,P:8:40:0.7:12`. [relato: saída `FINAL |`, chat de 2026-11-13; parcela por
`node -e` no mesmo chat.]

| grafo | guloso, teto | passo m | descascar, ms | vivos | busca nos vivos |
|---|---|---|---|---|---|
| P:6:40:0.7:11 (ω 69) | 62, **70** | 70 | 19322 | 0 | — |
| | | **69** | **164452** | 157 | 1017 nós, 30 ms |
| P:8:40:0.7:12 (ω 101) | 90, 104 | 104 | 15313 | 0 | — |
| | | 103 | 16888 | 0 | — |
| | | 102 | 24677 | 0 | — |
| | | **101** | **64533** | 104 | 102 nós, 7 ms |

Totais da descida: 188905 ms e 127969 ms.

- **M149.** O passo m = ω é o caro: 87,1% da descida em P:6:40:0.7:11 e 50,4% em P:8:40:0.7:12. Nele quase ninguém
  morre ([hipotese] e o descascar testa todo vértice por mais de uma rodada; as rodadas não foram contadas). Os passos com m > ω matam todos e custam de 15313 a 24677 ms.
- **M150.** Achar o clique nos vivos é quase de graça: 1017 e 102 nós, 30 e 7 ms. O descascar inteiro só serve para
  encolher o conjunto onde a busca roda, e a busca já acharia K_m com bem menos encolhimento.
- Nota: com a escada em largura (§58), o teto do topo de P:6:40:0.7:11 caiu de 71 para 70, e a descida tem 2 passos
  em vez de 3.
- [juizo] O caminho é tentar `temClique` com um limite de nós durante o descascar do passo m (por exemplo, ao fim de cada
  rodada), e parar assim que achar K_m. Achar K_m prova ω ≥ m em qualquer conjunto de vértices, e os passos de cima já
  provaram ω < m + 1, então parar ali não muda o veredito.

## 60. Achar o clique durante o descascar (acréscimo de 2026-11-13)

Pedido do Guilherme: no passo m da descida, tentar `temClique` com limite de nós enquanto o descascar corre, e parar
ao achar K_m (M150). Script: `experimentos/corrida-final.js`, nova função `temCliqueLim` e env `TENTA=1` (limite
`TENTA_LIM`, padrão 20000 nós; uma tentativa no início e uma a cada `TENTA_CADA` = 20 testes de vértice). A prova
continua valendo: K_m achado em qualquer conjunto prova ω ≥ m, e os passos de cima já provaram ω < m+1. Comando, as duas
corridas na mesma sessão, uma após a outra: `ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 DESCE_JUNTO=1
LARGURA=8 SO_ESC=1 [TENTA=1] node experimentos/corrida-final.js P:6:40:0.7:11,P:8:40:0.7:12`. [relato: saída `FINAL |`,
chat de 2026-11-13; razões por `node -e` no mesmo chat.]

| grafo | sem, ms | com, ms | razão | passo m = ω: descascar sem → com | vivos ao achar | tentativas no passo |
|---|---|---|---|---|---|---|
| P:6:40:0.7:11 (ω 69) | 306571 | 252751 | 1,21× | 275285 → 207090 (1,33×) | 183 | 16 |
| P:8:40:0.7:12 (ω 101) | 254680 | 224135 | 1,14× | 130889 → 97109 (1,35×) | 249 | 14 |

Nos passos sem clique (m > ω) as tentativas só custam: m70 de 25768 para 36973 ms (1,43×), m103 de 29379 para 32270
ms (1,10×), m102 de 56823 para 61753 ms (1,09×); m104 caiu de 26186 para 24288 ms.

**M151.** A tentativa acha K_ω nos dois camuflados, mas tarde: com 183 de 240 e 249 de 320 vértices ainda vivos, na 16ª
e na 14ª tentativa. As 15 e 13 anteriores bateram no limite de 20000 nós sem achar.

**M152.** O ganho total é pequeno, 1,21× e 1,14×, e cada lado tem uma corrida só. Hoje a máquina está lenta: a mesma
configuração sem a tentativa levou 306571 ms, contra 188905 ms na §59. [juizo] Com ganho dessa ordem e uma corrida por
lado, não dá para separar o efeito da variação; a opção fica desligada por padrão e não foi rodada nos 38 grafos.

> **Nota (2026-11-14, §61):** com 3 corridas por lado, as medianas dão 1,02× e 0,89× (em P:8:40:0.7:12, a tentativa
> deixa mais lento). Os 1,21× e 1,14× acima eram variação, como a M152 temia.

## 61. Buscar só entre os vértices que já passaram (acréscimo de 2026-11-14)

Pedido do Guilherme: na tentativa da §60, buscar K_m só entre os vértices que já passaram no teste da rodada 1, e não
entre todos os vivos. Todo vértice de um K_m passa (a prova da §45), então esse conjunto acaba contendo o clique.
Script: `experimentos/corrida-final.js`, env `TENTA=passou`: uma tentativa quando os aprovados chegam a m e depois a
cada 20 aprovados, com o mesmo limite de 20000 nós. Comando: o da §60, com `TENTA` vazio, `1` ou `passou`, as três em
rodízio, 3 vezes, na mesma sessão (2026-11-13 para 2026-11-14). [relato: saída `FINAL |`, chat de 2026-11-14;
medianas e razões por `node -e` no mesmo chat.]

| grafo | sem, ms (3 corridas) | TENTA=1 | TENTA=passou | mediana sem / 1 / passou | razão sem÷1, sem÷passou |
|---|---|---|---|---|---|
| P:6:40:0.7:11 | 272026, 324931, 264995 | 266028, 235691, 265968 | 287003, 260029, 292614 | 272026 / 265968 / 287003 | 1,02×, 0,95× |
| P:8:40:0.7:12 | 216466, 232381, 198856 | 229412, 249227, 242459 | 200541, 197332, 196161 | 216466 / 242459 / 197332 | 0,89×, 1,10× |

**M153.** `TENTA=passou` não achou K_ω em nenhuma das 6 corridas: 7 tentativas no passo m = ω, todas no limite, e o
clique veio da busca nos vivos depois do descascar, como sem a opção (157 e 104 vivos; 1017 e 102 nós). Nos passos
sem clique ela fez 0 tentativas, porque os aprovados não chegaram a m.

**M154.** Nenhuma das duas versões dá ganho que passe da variação entre corridas: a mesma configuração sem tentativa
vai de 264995 a 324931 ms no mesmo grafo. [juizo] Achar o clique cedo não barateia o passo m = ω nesses grafos; o
custo é o descascar inteiro, e as duas opções ficam desligadas.

> **Nota (2026-11-22, §74):** o [juizo] "achar o clique cedo não barateia" caiu. Pelo relógio com deriva o ganho não
> aparecia; por consultas, tentar ao fim de cada rodada leva o pior dos 38 a 0,9219.

[hipotese] As tentativas entre aprovados falham porque o limite de 20000 nós não basta num conjunto de 69 a 189
vértices densos, enquanto nos 157 vivos finais bastam 1017 nós: o que torna a busca barata é o descascar ter tirado
os vértices de fora, não o conjunto ser pequeno.

## 62. Onde o descascar gasta no passo m = ω (acréscimo de 2026-11-14)

Pedido do Guilherme: medir qual parte do descascar pesa no passo m = ω dos camuflados (M154). Script:
`experimentos/corrida-final.js`, env `PERFIL_D=1`: por passo da descida, ms em achar vizinhos (`viz`) e no teto, ms
do teto nos testes que usaram as ordens extras, ms e mortes por rodada, e, na rodada 1, vértices e ms por folga
(teto − (m−1), presa em −3..5; "curta" = menos de m−1 vizinhos). Comando: o da §59 com `PERFIL_D=1`, rodado duas vezes
na mesma sessão (a primeira com o registro das rodadas quebrado, consertado antes da segunda). [relato: saída `FINAL |`,
chat de 2026-11-14; parcelas por `node -e` no mesmo chat.] Os ms abaixo são da segunda corrida, menos a folga, que é
da primeira.

| passo | descascar, ms | teto com ordens extras (20 testes) | rodadas: testes, mortos, ms |
|---|---|---|---|
| P:6 m70 | 28658 | 14824 ms (51,8%) | r1 240, 218, 28655; r2 22, 22, 0 |
| P:6 **m69** | **241398** | 27656 ms (11,5%) | r1 240, 42, 121454; r2 198, 35, 76575; r3 163, 6, 24792; r4 157, 0, 18574 |
| P:8 m104 | 36620 | 9353 ms (25,6%) | r1 320, 318, 36604; r2 2, 2, 0 |
| P:8 m103 | 42425 | 18518 ms (43,7%) | r1 320, 312, 42413; r2 8, 8, 1 |
| P:8 m102 | 67946 | 24037 ms (35,4%) | r1 320, 219, 67930; r2 101, 101, 1 |
| P:8 **m101** | **150832** | 31938 ms (21,2%) | r1 320, 94, 119547; r2 226, 57, 25965; r3 169, 64, 3300; r4 105, 1, 1015; r5 104, 0, 998 |

Folga na rodada 1 de P:6 m69 (primeira corrida; vértices, ms): −2: 9, 4340 | −1: 33, 11134 | 0: 61, 43211 | 1: 53,
27116 | 2: 29, 10458 | 3: 25, 5602 | 4: 18, 2366 | 5 ou mais: 12, 1120.

**M155.** Achar vizinhos custa de 7 a 58 ms por passo. Todo o resto é o teto.

**M156.** A amostra do `ADAPTA` (os 20 primeiros testes, com 3 ordens) custa de 11,5% a 51,8% de cada passo, e é
refeita em todo passo da descida, porque cada descascar volta às 3 ordens no início.

**M157.** No passo m = ω, as rodadas depois da primeira custam 49,7% (m69) e 20,7% (m101). A última rodada não mata
ninguém e só confirma: 18574 e 998 ms.

**M158.** Na rodada 1 de m69, os vértices de folga 0 e 1 levam 66,8% do tempo da rodada (70327 de 105347 ms; o total
da rodada nessa corrida é maior porque inclui o `ADAPTA`). Um teste de folga 0 custa em média 708 ms; um de folga 5
ou mais, 93 ms. O teto é caro justo onde ele quase não fecha.

> **Nota (2026-11-22):** o parêntese da M158 "o total da rodada nessa corrida é maior porque inclui o `ADAPTA`" está
> errado. Lendo o código, o tempo por folga mede `tetoOrd` inteiro, com as ordens extras, então os 105347 ms já as
> incluem. O total da rodada 1 não foi impresso naquela corrida. Os 66,8% são da soma por folga.

## 63. Decidir o `ADAPTA` uma vez só na descida (acréscimo de 2026-11-17)

Pedido do Guilherme: a amostra do `ADAPTA` se refazia em todo passo da descida (M156); decidir uma vez só. Script:
`experimentos/corrida-final.js`, env `ADAPTA_UMA=1`: a decisão tomada nos 20 primeiros testes do primeiro passo vale
para os passos seguintes. A prova não muda: as ordens só trocam qual teto se usa, e todo teto é válido. Comando: o da
§59 com `ADAPTA_UMA` 0 ou 1, em rodízio, 3 vezes, na mesma sessão (2026-11-14 para 2026-11-17). [relato: saída
`FINAL |`, chat de 2026-11-17; medianas e razões por `node -e` no mesmo chat.]

| grafo | sem, ms (3 corridas) | com, ms (3 corridas) | mediana sem / com | razão |
|---|---|---|---|---|
| P:6:40:0.7:11 | 437316, 369789, 359590 | 343104, 338679, 369858 | 369789 / 343104 | 1,08× |
| P:8:40:0.7:12 | 345832, 269333, 263780 | 247001, 237900, 256306 | 269333 / 247001 | 1,09× |

**M159.** Nos dois grafos a amostra decide 1 ordem, e os passos seguintes já começam com 1. Em P:8:40:0.7:12 as 3
corridas com a mudança são todas mais rápidas que as 3 sem; em P:6:40:0.7:11 as faixas se cruzam (369858 com, 359590
sem).

**M160.** Com 1 ordem desde o início, o passo m69 deixa 152 vivos em vez de 157, e a busca neles cai de 1017 para 89
nós. O teto de uma ordem não é sempre maior que o de três: aqui, ao contrário, matou mais.

**M161.** O ganho é pequeno, 1,08× e 1,09×, e a máquina hoje está mais lenta que na §61 (mesmo comando sem a mudança:
mediana 369789 ms contra 272026). [juizo] A mudança não ataca o custo principal, que é o teto nos vértices de folga 0
e 1 (M158). Fica desligada até rodar nos 38 grafos, onde uma família pode precisar das ordens extras só nos passos
de baixo.

## 64. `ADAPTA_UMA` nos 38 grafos (acréscimo de 2026-11-17)

Pedido do Guilherme: rodar `ADAPTA_UMA=1` nos 38 grafos (M161). Script: `experimentos/corrida-final.js`
(`ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 DESCE_JUNTO=1 LARGURA=8 LIMITE=3600000`), corrida
completa, com `ADAPTA_UMA` 0 e depois 1, alternado por lista: `todos` inteiro, depois cada grafo da lista `J:…` da §39
e da lista `P:…` da §44, um por vez. Tabela pelo script de scratchpad `cmp56.js`, que lê as linhas `FINAL |`; razões
e medianas por `node -e` sobre ela, chat de 2026-11-17.

**Os 38 terminam nas duas, com o mesmo ω.** Os que mais mudam:

| grafo | vencedor (sem → com) | sem, ms | com, ms | com ÷ sem |
|---|---|---|---|---|
| P:10:30:0.7:10 | busca comum → busca comum | 19123 | 46296 | **2,42** |
| P:8:40:0.7:12 | descida → descida | 114728 | **192365** | 1,68 |
| J:6:40:0.7 | descida → descida | 2261 | 3495 | 1,55 |
| P:6:40:0.7:11 | descida → descida | **177866** | 151201 | 0,85 |
| G(70,0.7) | busca comum → busca comum | 45 | 28 | 0,62 |

O pior caso passa de 177866 ms (P:6:40:0.7:11) para 192365 ms (P:8:40:0.7:12).

**M162.** Nos 15 grafos que a busca comum vence nas duas, `ADAPTA_UMA` não muda nada do que vence: a razão ali é só
a variação da máquina, e vai de 0,62 a 2,42 (mediana 0,89). Nos outros 23, vai de 0,72 a 1,68 (mediana 0,94), dentro
dessa faixa.

**M163.** Uma corrida por grafo não separa `ADAPTA_UMA` da variação. P:8:40:0.7:12 contradiz a §63: lá as 3
corridas com a opção foram todas mais rápidas; aqui uma corrida com ela foi 1,68× mais lenta. [juizo] A opção fica
desligada; não há sinal de que ela piore o ω ou mude vencedor, nem de que ganhe nos 38.

**M164.** A máquina variou entre sessões de novo: P:6:40:0.7:11 sem a opção levou 177866 ms aqui e teve mediana de
369789 ms na §63, com o mesmo comando.

## 65. O teto por dentro no passo m = ω, e duas tentativas de baratear (acréscimo de 2026-11-17)

Pedido do Guilherme: atacar o teto nos vértices de folga 0 e 1 (M158). Script: `experimentos/corrida-final.js`, três
envs novas: `PERFIL_E=1` (mede, por passo da descida, `tetoOrd`, a soma dos pedaços do complemento, a escada no W
inteiro depois da soma, e a escada nos W que não se dividem), `CACHE_P=1` e `PODA=c` (abaixo). Comando: o da §59 com
essas envs. [relato: saídas `FINAL |`, chat de 2026-11-17; parcelas por `node -e` no mesmo chat.] Os contadores de
`PERFIL_E` contam toda chamada com alvo, inclusive as das ordens extras e as recursivas com alvo; por isso as
parcelas somam mais que o tempo da primeira ordem.

**Onde vai o teto em P:6 m69** (corrida com o contador consertado: `tetoOrd` 758 chamadas, 185965 ms; primeira ordem
170766 ms; ordens extras 8,2% do total):

| parte | chamadas | ms | fecham (teto ≤ alvo) |
|---|---|---|---|
| W que não se divide no complemento: escada no W inteiro | 231 | 89966 (389 por chamada) | 27 |
| soma dos pedaços do complemento | 558 | 46232 | 25 |
| escada no W inteiro depois da soma | 533 | 49601 | 31 |

Em P:8 m101, o W que não se divide leva 45890 de 72350 ms da primeira ordem (63,4%).

**M165.** O W não se divide porque as 20 arestas tiradas entre peças ligam as peças no complemento. A escada no W
inteiro é a parte mais cara, e fecha pouco: 27 de 231 em m69.

**M166.** `CACHE_P=1` (guardar o teto de cada pedaço, que só depende de A e da lista em ordem) não ajuda: em m69, 2225
acertos e 616 faltas, e o passo não fica mais rápido (208304 ms com, 190604 sem, mesma sessão). Os pedaços não são a
parte cara.

**`PODA=c`.** Para qualquer partição de W em partes B_1..B_t, ω(W) ≤ Σ ω(B_i): um clique K de W corta cada parte num
clique, e |K| = Σ |K ∩ B_i|. Então posso partir W como quiser e somar os tetos das partes. A partição escolhida: os
pedaços do complemento de W, ignorando as arestas do complemento cujos dois vértices têm menos de c não-vizinhos em
comum dentro de W. Uma aresta tirada entre peças liga u e v que quase não têm não-vizinhos em comum, porque v é vizinho
de toda a peça de u. O teto final é o mínimo entre essa soma e o caminho antigo, e continua válido.

| passo | sem poda: W que não se divide, fecham | `PODA=1`: partidas, fecham só pela soma | `PODA=2`: partidas, fecham |
|---|---|---|---|
| P:6 m70 | 83, 49 | 83, 2 | 83, 2 |
| P:6 **m69** | 231, 27 | 231, **1** | 231, **0** |
| P:8 m104 | 78, 71 | 78, 70 | 78, 69 |
| P:8 m103 | 88, 65 | 88, 50 | 88, 54 |
| P:8 m102 | 95, 41 | 95, 15 | 95, 13 |
| P:8 **m101** | 231, 59 | 231, **14** | 231, **10** |

**M167.** A poda parte todo W que não se dividia, e custa pouco (2636 a 3418 ms no passo m = ω). Mas a soma das partes
quase nunca fecha no passo m = ω: 1 e 14 de 231 com `PODA=1`. Nos passos acima de ω em P:8 ela fecha a maioria (70 de
78 em m104), e o W que sobra para a escada cai de 78 para 8.

**M168.** [juizo] No passo m = ω os vértices estão perto de um clique de verdade, e o teto por peças fica 1 ou 2 acima
do alvo; não há partição barata que feche ali. Os tempos das corridas com poda não se comparam com os sem poda: a
máquina estava mais lenta (P:6 sem poda, 217024 ms numa corrida desta sessão; com `PODA=1`, 370167 ms horas depois, com
as mesmas contagens nos passos sem poda). As contagens de "fecham" não dependem da máquina. `PODA` fica desligada.

## 66. Há o que fechar nos vértices de folga 0 e 1? (acréscimo de 2026-11-17)

Pedido do Guilherme: medir se o teto dos vértices de folga 0 e 1 está acima do clique exato da vizinhança, ou se
não há o que fechar (M168). Script: `experimentos/corrida-final.js`, env `EXATO=lim`: na rodada 1 de cada passo da
descida, para todo vértice v com teto − (m−1) igual a 0 ou 1, procura K_{m−1} em N(v) com `temCliqueLim` (limite de
lim nós). "tem": achou, então v está num K_m e nenhum teto o mata. "não tem": a busca terminou sem achar, então ω(N(v))
< m−1 e um teto perfeito mataria v. "indeciso": bateu no limite. Comando: `ESCADA=desce GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 EXATO=200000 node experimentos/corrida-final.js P:6:40:0.7:11,P:8:40:0.7:12`
(só a descida, sem a corrida: com `DESCE_JUNTO` a medida atrasa a descida e a escada vence antes, e a saída da
descida se perde). [relato: saída `FINAL |`, chat de 2026-11-17; somas por `node -e` no mesmo chat.]

| passo | vértices de folga 0 e 1 | tem | não tem | indeciso |
|---|---|---|---|---|
| P:6 m70 | 16 | 0 | 6 | 10 |
| P:6 **m69** | 114 | 29 | 14 | 71 |
| P:8 m104 | 2 | 0 | 0 | 2 |
| P:8 m103 | 8 | 0 | 3 | 5 |
| P:8 m102 | 79 | 0 | 73 | 6 |
| P:8 **m101** | 119 | 2 | **87** | 30 |

**M169.** Em P:8 m101, 87 dos 119 vértices de folga 0 e 1 não estão em nenhum K_101: a busca prova isso dentro do
limite, e o teto não. Há o que fechar, e a busca exata limitada fecha onde o teto não fecha.

**M170.** Em P:6 m69 a resposta é outra: 29 dos 114 estão num K_69 de verdade e não morrem com teto nenhum, e 71
ficam indecisos com 200000 nós.

**M171.** A medida é cara: 437983 ms em m69 e 763033 ms em m101, em média 3842 e 6412 ms por vértice. A maior parte
deve vir dos indecisos, que gastam o limite inteiro. [hipotese] Com limite pequeno, a busca pode servir de teste de
morte: quem ela prova "não tem" morre, com prova exata; quem bate no limite segue vivo.

## 67. A busca limitada como teste de morte (acréscimo de 2026-11-18)

Pedido do Guilherme: usar a busca limitada para matar vértices no descascar (M171). Script:
`experimentos/corrida-final.js`, env `MATA=lim` (`MATA_F=1`): em toda rodada, se v sobrevive ao teto com folga 0 ou 1,
roda `temCliqueLim(A, N(v), m−1, lim)`; se a busca termina sem achar, v morre. A morte é provada: ω(N(v)) < m−1,
então v não está em nenhum K_m. Comando: `ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1
MATA=lim node experimentos/corrida-final.js P:6:40:0.7:11,P:8:40:0.7:12`, lim = 0, 1000, 5000, 20000, em sequência, na
mesma sessão. [relato: saída `FINAL |`, chat de 2026-11-18.]

| passo | lim | testes | mortes pela busca | "tem" | no limite | ms da busca | descascar, ms | vivos |
|---|---|---|---|---|---|---|---|---|
| P:6 m69 | 0 | — | — | — | — | — | 121236 | 157 |
| | 1000 | 321 | 15 | 83 | 223 | 14173 | 392325 | 133 |
| | 5000 | 337 | 36 | 126 | 175 | 38871 | 288127 | 110 |
| | 20000 | 273 | 46 | 98 | 129 | 128995 | 383836 | 107 |
| P:8 m101 | 0 | — | — | — | — | — | 148578 | 104 |
| | 1000 | 303 | 34 | 193 | 76 | 8635 | 94499 | 104 |
| | 5000 | 309 | 40 | 210 | 59 | 30703 | 103318 | 104 |
| | 20000 | 301 | 41 | 215 | 45 | 98537 | 171620 | 104 |

Totais: P:6 145026, 448023, 333741, 428139 ms; P:8 266879, 218544, 223384, 453818 ms. O ω é 69 e 101 em todas.

**M172.** A busca mata pouco: no máximo 46 em m69 e 41 em m101. Em m101 os vivos ao fim não mudam (104): quem ela
mata, o teto mataria numa rodada seguinte. Os 87 "não tem" da §66 precisavam de mais de 20000 nós cada para a prova.

**M173.** Nas rodadas seguintes, a maioria dos testes dá "tem" (até 215 em m101): o vértice está mesmo num K_{m−1} da
vizinhança daquela rodada, e nenhum teste o mata.

**M174.** Os tempos não mostram ganho. Em m69 o descascar fica 2,4× a 3,2× mais lento, com a busca custando só 14173 a
128995 ms; o resto da diferença é o teto, e [hipotese] pode ser variação da máquina, que já foi de 0,62× a 2,42× entre
corridas iguais (M162). Em m101 a busca com lim 1000 e 5000 sai mais rápida (94499 e 103318 contra 148578 ms), dentro da
mesma faixa. [juizo] `MATA` fica desligada.

## 68. Quanto a máquina oscila (acréscimo de 2026-11-18)

Pedido do Guilherme: medir a oscilação da máquina antes de novas comparações (M162, M174). Comando: a configuração de
referência (`ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 DESCE_JUNTO=1 LARGURA=8 LIMITE=3600000`),
`node experimentos/corrida-final.js todos` e depois `P:6:40:0.7:11,P:8:40:0.7:12`, 3 vezes seguidas, sem mudar nada
(início às 18:52, 18:59 e 19:09; fim às 19:21). Tabela e razões pelos scripts de scratchpad `var68.js` e `node -e`,
que leem as linhas `FINAL |`, chat de 2026-11-18.

| grafo | ms nas 3 corridas | maior ÷ menor |
|---|---|---|
| junção 10 Grötzsch | 7687, 13131, 16025 | 2,08 |
| junção 8 G(15,0.6) | 306, 644, 718 | 2,35 |
| G(120,0.8) | 248, 496, 553 | 2,23 |
| P:6:40:0.7:11 | 219869, 301930, 320914 | 1,46 |
| P:8:40:0.7:12 | 218371, 252417, 339463 | 1,55 |

Nos 19 grafos, maior ÷ menor vai de 1,41 a 2,35, mediana 1,92. O ω é o mesmo nas 3 em todos.

**M175.** A oscilação não é ruído: é uma deriva. A primeira corrida foi a mais rápida nos 19 grafos. A segunda levou
de 1,16× a 2,10× a primeira (mediana 1,75); a terceira, de 1,41× a 2,35× (mediana 1,92). Entre a segunda e a
terceira a razão fica entre 0,92 e 1,34 (mediana 1,11). A máquina fica mais lenta depois dos primeiros minutos de
carga e não volta. [hipotese] Calor ou modo de energia.

**M176.** O vencedor troca entre escada e descida de uma corrida para outra em 8 dos 11 grafos de junção de `todos`:
os dois chegam perto, e a ordem depende do tempo de cada thread.

**M177.** [juizo] Comparação "A, depois B" penaliza B. Isso atinge resultados já registrados: na §64, `ADAPTA_UMA`
rodou sempre depois da referência, e na §67 os limites de `MATA` rodaram depois de lim = 0. As lentidões que essas
seções mostram para a opção nova cabem na deriva. As conclusões ("fica desligada", "sem ganho visível") continuam de
pé, porque nenhuma delas afirmou perda. Daqui em diante: alternar A e B grafo a grafo (A B B A) e preferir contagens
de trabalho (degraus, nós, testes), que não dependem da máquina.

## 69. Contagem de trabalho no lugar do relógio (acréscimo de 2026-11-18)

Pedido do Guilherme: comparar opções por uma contagem de trabalho que não dependa da máquina (M177). Script:
`experimentos/corrida-final.js`, env `TRABALHO=1`: conta cada chamada de `degrau` e os nós de `omegaContado` dentro
dela, e imprime por passo da descida e no total da thread. Comando: `TRABALHO=1 ESCADA=desce GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 node experimentos/corrida-final.js J:4:60:0.6,P:6:40:0.7:11,P:8:40:0.7:12`
(e, à parte, `"de 16 Grotzsch"`; nomes e listas `J:`/`P:` misturados na mesma chamada rodam só o primeiro), duas vezes
seguidas. Sem corrida entre threads: com corrida, o trabalho da thread que vence depende de quando a outra para.
[relato: saída `FINAL |`, chat de 2026-11-18; ms por milhão de nós e razões por `node -e` no mesmo chat.]

| grafo / passo | degraus | nós | ms, corrida 1 | ms, corrida 2 |
|---|---|---|---|---|
| junção 16 Grötzsch (total) | 38 | 9185975 | 3470 | 3633 |
| J:4:60:0.6 (total) | 57 | 3981270 | 3854 | 4091 |
| P:6 m70 | 2095 | 30622781 | 15837 | 15779 |
| P:6 m69 | 13992 | 203711890 | 106131 | 118921 |
| P:8 m104 | 2899 | 23516911 | 9231 | 10141 |
| P:8 m103 | 2989 | 28744507 | 10475 | 12317 |
| P:8 m102 | 5576 | 58686548 | 19237 | 22349 |
| P:8 m101 | 43931 | 138950430 | 50591 | 55642 |

**M178.** As contagens saem idênticas nas duas corridas, em todos os grafos e passos; os ms não (P:6 total 1,10× e
P:8 total 1,12× da corrida 1 para a 2).

**M179.** Os nós acompanham o tempo dentro de um grafo: de 328 a 393 ms por milhão de nós nos passos de P:8, e 517 e
521 nos de P:6 (corrida 1). Entre grafos a razão muda, então nós só comparam a mesma entrada.

**M180.** [juizo] Daqui em diante, opção que só muda o caminho (não a resposta) se compara por degraus e nós, com
`SO_ESC=1` e sem `DESCE_JUNTO`; o relógio fica para a decisão final, com A e B alternados.

> **Nota (2026-11-22, §74): a régua desta seção está errada.** Nós não comparam opções, nem na mesma entrada: um nó da
> busca custa de 30,8 a 176,7 vezes um nó do teto (tempos da corrida da §70), e fora dos nós há trabalho que varia por
> opção. A contagem é determinística, como diz a M178, mas mede a coisa errada. A régua passa a ser consultas de aresta.

## 70. As opções em aberto, refeitas por contagem de trabalho (acréscimo de 2026-11-21)

Pedido do Guilherme: refazer pela contagem da §69 as comparações que o relógio deixou em aberto (M180). Script:
`experimentos/corrida-final.js`, `TRABALHO=1`, que agora conta também os nós de `temCliqueLim` ("busca limitada").
Comando: `TRABALHO=1 ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 [opção] node
experimentos/corrida-final.js P:6:40:0.7:11,P:8:40:0.7:12`, uma corrida por opção (a contagem não muda entre corridas,
M178). Trabalho = nós dentro de `degrau` + nós da busca limitada. A busca final nos vivos (1017 nós ou menos) fica de
fora por ser pequena. Em `PODA`, a contagem de não-vizinhos comuns não entra; o trabalho dela é maior do que o da
tabela. [relato: saída `FINAL |`, chat de 2026-11-21; razões por `node -e` no mesmo chat.] A referência repete
exatamente as contagens da §69.

| opção | P:6: degraus, trabalho | ÷ ref | P:8: degraus, trabalho | ÷ ref | pior dos dois ÷ pior da ref |
|---|---|---|---|---|---|
| referência | 16169, 239422193 | 1 | 55449, 254167354 | 1 | 1 |
| `ADAPTA_UMA=1` | 20502, 245985030 | 1,027 | 56528, 214606108 | 0,844 | 0,968 |
| `MATA=1000` | 20991, 233150894 | 0,974 | 36713, 211774491 | 0,833 | **0,917** |
| `MATA=5000` | 34306, 239676783 | 1,001 | 36750, 201220759 | 0,792 | 0,943 |
| `PODA=1` | 55440, 246659319 | 1,030 | 132594, 251294508 | 0,989 | 0,989 |

O ω é 69 e 101 em todas.

**M181.** Pela contagem, `ADAPTA_UMA` e `MATA` economizam de 15,6% a 20,8% do trabalho em P:8:40:0.7:12. Em
P:6:40:0.7:11 o efeito fica entre −2,6% e +2,7%. `PODA=1` não economiza nos dois, mesmo sem contar o trabalho dela.

**M182.** No critério do pior caso, o melhor é `MATA=1000`: o pior dos dois grafos cai de 254167354 para 233150894 nós
(0,917). O pior passa a ser P:6:40:0.7:11.

**M183.** Isso corrige a leitura do relógio: a §64 e a §67 não viam ganho porque a opção rodava em segundo e a máquina
deriva (M175). `ADAPTA_UMA` e `MATA` ficam desligadas por enquanto: o ganho está nos camuflados, e falta conferir nos
38 grafos, também por contagem.

> **Nota (2026-11-22, §74): a tabela, a M181, a M182 e a M183 caem** como comparação de custo. Elas usam nós. Por
> consultas, `MATA=1000` dá 1,038 em P:6 e 1,032 em P:8, e `ADAPTA_UMA=1` dá 0,908 e 0,870.

## 71. `MATA` e `ADAPTA_UMA` nos 38 grafos, por contagem de trabalho (acréscimo de 2026-11-21)

Pedido do Guilherme: conferir nos 38 grafos o ganho da §70 (M183). Comando: `TRABALHO=1 ESCADA=desce GULOSO=busca
ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 LIMITE=600000 [opção] node experimentos/corrida-final.js L`, com L =
`todos`, cada grafo da lista `J:…` da §39 e cada um da lista `P:…` da §44; opções: nenhuma, `MATA=1000`,
`ADAPTA_UMA=1`, as duas. Só a descida, sem corrida. Trabalho = nós em `degrau` + nós da busca limitada. Tabela e
razões pelos scripts de scratchpad `t71.js` e `node -e`, que leem as linhas `FINAL |`, chat de 2026-11-21.

**Os 38 terminam nas 4, com o mesmo ω, dentro do limite.** Razão do trabalho contra a referência (3 casas):

| opção | menor | maior | pioram | melhoram | pior grafo, trabalho |
|---|---|---|---|---|---|
| referência | — | — | — | — | 254167354 (P:8:40:0.7:12) |
| `MATA=1000` | 0,358 | 1,003 | 1 | 14 | 233150894 (P:6:40:0.7:11) |
| `ADAPTA_UMA=1` | 0,524 | **1,827** | 4 | 6 | 245985030 (P:6:40:0.7:11) |
| as duas | 0,246 | **1,827** | 2 | 15 | 233051052 (P:6:40:0.7:11) |

Os que mais mudam: G(100,0.75) 0,358 com `MATA`; junção 10 de Grötzsch 1,827 com `ADAPTA_UMA` (27939933 →
51035483 nós); P:4:40:0.7:11 0,601 com `MATA`; J:6:30:0.7 0,829 com `ADAPTA_UMA`.

**M184.** `MATA=1000` não piora nenhum grafo além de 1,003 (P:10:30:0.7:10) e baixa o pior caso de 254167354 para
233150894 nós (0,917). Ela ganha mais nos sorteados G(n, p), de 0,358 a 0,602, onde muitos vértices têm folga
pequena e a busca prova rápido.

**M185.** `ADAPTA_UMA=1` piora a junção 10 de Grötzsch em 1,827×. [hipotese] A amostra do primeiro passo decide 1
ordem, e os passos de baixo precisavam das 3; a decisão não foi impressa nessa corrida. Juntas, as duas ganham 0,1 milhão de nós no pior caso sobre `MATA` sozinha e
herdam essa piora.

> **Nota (2026-11-22, §75):** a hipótese da M185 foi medida e se confirma: na junção 10 de Grötzsch a decisão é 1 ordem
> em m22, e m21 passa de 17100 para 47303 ms com ela.

**M186.** [juizo] Pelo pior caso, `MATA=1000` entra na configuração de referência da descida. `ADAPTA_UMA` fica
desligada. Ressalva: a medida é da descida sozinha; na corrida, a thread que vence pode mudar.

> **Nota (2026-11-22, §74): a M184 e a M186 estão revogadas.** Por consultas, `MATA=1000` piora o pior caso em 1,0384
> e piora 12 dos 38 grafos. Ela sai da configuração de referência. O ω medido nesta seção continua valendo.

## 72. Ajuste do limite da `MATA` nos 38 grafos (acréscimo de 2026-11-21)

Pedido do Guilherme: ajustar o limite da `MATA` e ver se vale testar também folga 2 (M184). Comando: o da §71 com
`MATA=250`, `MATA=500`, `MATA=2000` e `MATA=1000 MATA_F=2`. A referência e `MATA=1000` vêm da corrida da §71: a
contagem não muda entre corridas (M178). Tabela e razões pelos scripts de scratchpad `t71.js` e `node -e`, chat de
2026-11-21.

**Os 38 terminam nas 4, com o mesmo ω.** Razão do trabalho contra `MATA=1000` (3 casas; o pior caso em 4 casas):

| opção | menor | maior | pioram | melhoram | pior grafo, trabalho | pior ÷ pior de `MATA=1000` |
|---|---|---|---|---|---|---|
| `MATA=1000` | — | — | — | — | 233150894 (P:6:40:0.7:11) | 1 |
| `MATA=250` | 0,996 | 1,431 | 11 | 2 | 263356092 (P:6) | 1,1296 |
| `MATA=500` | 0,993 | 1,188 | 8 | 1 | 252525373 (P:6) | 1,0831 |
| `MATA=2000` | 0,911 | 1,178 | 5 | 5 | 235773594 (P:6) | 1,0112 |
| `MATA=1000 MATA_F=2` | 0,738 | 1,046 | 3 | 6 | 233232467 (P:6) | 1,0003 |
| sem `MATA` | 0,996 (J:6:30:0.7) | 2,796 (G(100,0.75)) | 14 | 1 | 254167354 (P:8) | 1,0901 |

> **Nota (2026-11-22):** na linha "sem `MATA`", o menor é 0,997 (P:10:30:0.7:10), e não 0,996 (J:6:30:0.7): o valor foi
> copiado da linha `MATA=250`. Conferido na saída de `t71.js`. As outras colunas e a decisão não mudam.

**M187.** O limite 1000 é o melhor dos quatro no pior caso. Com 250 o pior caso fica acima do da referência sem
`MATA` (263356092 contra 254167354): a busca curta quase não prova nada e ainda custa.

**M188.** Folga 2 ajuda em alguns sorteados (G(100,0.75) 0,738) e piora outros (G(120,0.8) 1,046); no pior caso fica
igual (1,0003). [juizo] Não entra. A referência da descida segue `MATA=1000`, `MATA_F=1`.

> **Nota (2026-11-22, §74): o ajuste desta seção não vale.** Ele foi feito em nós, e `MATA` saiu da referência. Por
> consultas, `MATA=250` também piora o pior caso (1,0824); os outros limites não foram refeitos.

## 73. Onde vai o trabalho do pior caso com `MATA=1000` (acréscimo de 2026-11-22)

Pedido do Guilherme: medir onde vai o trabalho de P:6:40:0.7:11, o pior caso da §72, por passo, rodada e folga. Script:
`experimentos/corrida-final.js`, env `PERFIL_T=1`: por passo, rodada e folga, conta testes, mortes e trabalho (nós em
`degrau` mais nós da busca limitada, §70). Comando: `TRABALHO=1 PERFIL_T=1 MATA=1000 ESCADA=desce GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 node experimentos/corrida-final.js P:6:40:0.7:11`. [relato: saída `FINAL |`
tabulada pelo script de scratchpad `tab73.js`; parcelas por `node -e`; chat de 2026-11-22.] O total repete o da §72,
233150894, com ω = 69.

| onde | trabalho | parcela do total |
|---|---|---|
| antes da descida (guloso e teto do topo) | 5087522 | 2,2% |
| passo m70 (prova que não há K_70) | 30638797 | 13,1% |
| **passo m69** (m = ω) | **197424575** | **84,7%** |

Dentro de m69, por rodada:

| rodada | testes | mortes | trabalho | parcela de m69 |
|---|---|---|---|---|
| 1 | 240 | 42 | 110499639 | 56,0% |
| 2 | 198 | 43 | 54489261 | 27,6% |
| 3 | 155 | 14 | 16341239 | 8,3% |
| 4 | 141 | 8 | 8902971 | 4,5% |
| 5 | 133 | 0 | 7191465 | 3,6% |

Dentro de m69, por folga na hora do teste:

| folga | testes | mortes | trabalho | parcela de m69 |
|---|---|---|---|---|
| negativa (o teto mata) | 92 | 92 | 28721910 | 14,5% |
| **0** | 131 | 9 | 63422820 | **32,1%** |
| **1** | 190 | 6 | 45319904 | **23,0%** |
| 2 | 114 | 0 | 22466884 | 11,4% |
| 3 ou mais | 340 | 0 | 37493057 | 19,0% |

**M189.** O passo m = ω é 84,7% do trabalho. Dentro dele, 85,5% vai para testes com folga 0 ou mais, e só 14,5% para
os testes em que o teto mata.

**M190.** As folgas 0 e 1 levam 55,1% de m69 (321 testes, 15 mortes, todas pela busca da `MATA`). As folgas 2 ou mais
levam 30,4% e não matam ninguém. A busca da `MATA` em si custa 0,1% do passo: o caro é o teto que vem antes dela.

**M191.** As rodadas 2 a 5 levam 44,0% de m69. Elas só existem para encolher os vivos antes da busca final.
[hipotese] A busca nos vivos já acharia o K_69 depois da rodada 1 ou 2. Parar o descascar ali é válido, porque deixar
de matar um vértice nunca torna a resposta errada; o risco é a busca final ficar cara. A M154 disse que achar o
clique cedo não barateia, mas foi julgada pelo relógio, antes de se conhecer a deriva (M175).

> **Nota (2026-11-22, §74):** as parcelas desta seção são em nós e não valem como custo. O "0,1%" da busca da M190 está
> errado: ela é 5,7% das consultas e 3,7% do relógio em P:6. A hipótese da M191 se confirmou, com ganho de 7,8%.

## 74. Parar ao achar o clique, e a régua certa: consultas de aresta (acréscimo de 2026-11-22)

Pedido do Guilherme: tentar achar o clique ao fim de cada rodada do descascar (M191). Antes de medir, a régua das §69 a
§73 caiu: ela somava nós do teto e nós da busca como iguais, e nos tempos da corrida da §70 um nó da busca custa de 30,8
a 176,7 vezes um do teto (script de scratchpad `reg.js`).

**A régua.** O critério é do Guilherme (2026-11-04): toda aresta conta, presente e ausente. Script novo:
`experimentos/conta-consultas.js`. Ele roda uma cópia instrumentada de `corrida-final.js` e conta toda leitura de
`A[u][v]` e todo `E.has` de `viz`, dê 0 ou 1. Não conta operações de fila, conjunto e ordenação.

**A parada.** `experimentos/corrida-final.js`, env `TENTA_R=lim`: ao fim de cada rodada da descida que matou alguém,
com pelo menos m vivos, roda `temCliqueLim(A, vivos, m, lim)` e para se achar K_m. A prova não muda: o K_m achado dá
ω ≥ m, e os passos de cima já deram ω < m+1.

Comando: `ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 SO_ESC=1 LIMITE=3600000 [opção] node
experimentos/conta-consultas.js L`, com L = `todos`, a lista `J:…` da §39 e a lista `P:…` da §44, as 8 versões ao
mesmo tempo. [relato: saídas `FINAL |`, tabuladas pelos scripts de scratchpad `t74.js` e `v74.js`, chat de 2026-11-22.]

**Os 38 terminam nas 8, com o mesmo ω.** Consultas contra a referência sem opção ("pioram" e "melhoram" = mais de 0,1%):

| opção | menor | maior | pioram | melhoram | pior grafo (P:6:40:0.7:11 em todas), consultas | ÷ pior da referência |
|---|---|---|---|---|---|---|
| referência | — | — | — | — | 12560454504 | 1 |
| **`TENTA_R=200`** | 0,922 | 1,002 | 2 | 6 | **11579315491** | **0,9219** |
| `TENTA_R=2000` | 0,759 | 1,003 | 2 | 7 | 11584147964 | 0,9223 |
| `TENTA_R=20000` | 0,661 | 1,003 | 3 | 7 | 11631418322 | 0,9260 |
| `MATA=1000` | 0,335 | 1,083 | 12 | 8 | 13042803588 | **1,0384** |
| `MATA=250` | 0,379 | 1,144 | 9 | 8 | 13594869723 | 1,0824 |
| `MATA=1000 TENTA_R=2000` | 0,335 | 1,060 | 11 | 9 | 12088100964 | 0,9624 |
| `ADAPTA_UMA=1` | 0,520 | **1,905** | 3 | 7 | 11399296265 | 0,9076 |

**A régua contra o relógio.** Nos grafos de mais de 10 s e nas opções que mudam o custo em 5% ou mais (40 pares), o erro
mediano da razão contra a do relógio é 0,026 por consultas e 0,060 por nós; consultas ficam mais perto em 27 dos 40.

**M192.** Consultas de aresta são a régua das comparações. Os nós trocavam até o sinal: em P:6, `MATA=1000` dá 0,974
em nós e 1,038 em consultas; `ADAPTA_UMA` dá 1,027 em nós e 0,908 em consultas (0,933 no relógio).

**M193.** Parar ao achar funciona. Em P:6:40:0.7:11 o K_69 sai ao fim da rodada 2, e o total cai para 0,9219 com limite
200. Em nós a queda pareceria 0,847. A parada não piora nenhum dos 38 além de 1,002.

**M194.** `MATA` piora o pior caso (1,0384; no relógio, 0,990 em P:6, sem ganho). Ela ajuda muito nos sorteados
(G(100,0.75) 0,335), que não são o pior caso.

**M195.** [juizo] Pelo pior caso, `TENTA_R=200` entra e `MATA` sai. Referência da descida: `ESCADA=desce GULOSO=busca
ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200`. `ADAPTA_UMA` reabre: sozinha tem o menor pior caso (0,9076),
mas piora a junção 10 de Grötzsch em 1,905, e falta medi-la junto com a parada. Ressalva: tudo aqui é a descida sozinha,
sem a corrida com as outras threads.

## 75. `ADAPTA_UMA` junto com a parada cedo (acréscimo de 2026-11-22)

Pedido do Guilherme: medir `ADAPTA_UMA=1` junto com `TENTA_R=200` (M195). Comando: o da §74 com as duas envs. A
referência e cada opção sozinha vêm da corrida da §74; consultas não dependem da hora nem da carga da máquina. [relato:
saídas `FINAL |`, tabuladas pelo script de scratchpad `t75.js`; razões por `node -e`; chat de 2026-11-22.]

**Os 38 terminam, com o mesmo ω.** Consultas de aresta ("pioram" e "melhoram" = mais de 0,1%):

| configuração | menor ÷ ref | maior ÷ ref | pioram | melhoram | pior grafo, consultas | ÷ pior da ref |
|---|---|---|---|---|---|---|
| referência da §74 sem opção | — | — | — | — | 12560454504 (P:6) | 1 |
| `TENTA_R=200` | 0,922 | 1,002 | 2 | 6 | 11579315491 (P:6) | 0,9219 |
| `ADAPTA_UMA=1` | 0,520 | 1,905 | 3 | 7 | 11399296265 (P:6) | 0,9076 |
| **as duas** | 0,520 | 1,905 | 3 | 10 | **9449561139 (P:6)** | **0,7523** |

Contra `TENTA_R=200`, que era a referência: o pior caso cai para 0,8161.

**M196.** As duas juntas rendem mais que o produto de cada uma: 0,7523, contra 0,837 do produto. Nos dois camuflados
grandes o clique continua saindo ao fim da rodada 2. [hipotese] Sem as ordens extras da amostra, as rodadas 1 e 2
ficam mais baratas, e a parada corta as seguintes; o custo por rodada não foi medido nessa corrida.

**M197.** O preço é a junção 10 de Grötzsch, 1,905 (799475425 → 1522950019 consultas). A causa está medida: a amostra de
m22 decide 1 ordem, e em m21, que precisava das 3, os nós do teto sobem 2,67 vezes e o relógio 2,77 (corrida da §74).
Esse grafo fica em 0,161 do pior caso novo. Os outros dois que pioram são J:4:30:0.7 (1,033) e P:10:30:0.7:10 (1,029
contra `TENTA_R=200`).

**M198.** [juizo] Pelo pior caso, as duas entram. Referência da descida: `ESCADA=desce GULOSO=busca ORDENS=3
ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1`. O segundo pior é G(120,0.8), com 8897938683 consultas,
0,942 do primeiro: baixar só P:6 rende pouco daqui em diante. Ressalva: um grafo maior com o defeito da junção 10 pode
virar o pior caso, e isso ainda não foi procurado. Tudo aqui é a descida sozinha.

## 76. Procurar um grafo que quebre o `ADAPTA_UMA` (acréscimo de 2026-11-22)

Ordem do dono em chat, 2026-11-22 ("Sim, procurar"). Seletor novo em `experimentos/corrida-final.js`: `Z:t:sp:se` =
junção de t Grötzsch sem 20 arestas, perturbação `rng(sp)`, rótulos `rng(se)`; `Z:10:11:5` é a junção 10 de `graf`.
Comando, por grafo e versão (U = 0 ou 1), da pasta `experimentos/`:

```
ESCADA=desce GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=U SO_ESC=1 LIMITE=3600000 node conta-consultas.js Z:t:sp:se
```

Dez grafos: `Z:10:11:5` (controle), `Z:9:11:5`, `Z:11:11:5`, `Z:10:11:{6,7,8}`, `Z:10:12:5`, `Z:10:13:5`,
`Z:10:12:6`, `Z:10:13:7`. Mesmo ω com e sem a opção nos dez (20, ou 18 para t = 9, ou 22 para t = 11).

**M199.** Controle positivo: `Z:10:11:5` deu 799475425 consultas sem `ADAPTA_UMA` e 1522950019 com ela, os mesmos da §75.
O seletor novo monta o mesmo grafo.

**M200.** Em seis dos dez o teto já é igual ao guloso e não há descida: `Z:9:11:5`, `Z:11:11:5` e as quatro com
perturbação 12 ou 13. Ali as duas versões gastam o mesmo número de consultas (de 15866890 a 134634938). Só a perturbação
`rng(11)` com t = 10 deixou teto 22 contra guloso 20, nas sementes testadas.

**M201.** Nas quatro que descem, razão das consultas com `ADAPTA_UMA` sobre sem ela, e fração do pior caso da §75
(9449561139):

| grafo | sem | com | com/sem | com/pior |
|---|---|---|---|---|
| `Z:10:11:5` | 799475425 | 1522950019 | 1,905 | 0,161 |
| `Z:10:11:6` | 2251793418 | 1780075012 | 0,791 | 0,188 |
| `Z:10:11:7` | 3386014346 | 2735385545 | 0,808 | 0,289 |
| `Z:10:11:8` | 4049019524 | 1865390773 | 0,461 | 0,197 |

Razões por `node -e` sobre esses números. Só a semente de rótulos 5 piora; nas outras três a opção ajuda. O maior custo
novo é 0,289 do pior caso.

**M202.** [juizo] Nesta busca nenhum grafo quebrou o `ADAPTA_UMA` a ponto de virar o pior caso. O defeito da junção 10
depende dos rótulos, e não de ser junção de Grötzsch. Fica na referência. Não cobre: perturbações com outras sementes para
t = 9, 11, 12 que façam teto > guloso; grafos fora da família.

## 77. Varredura de sementes nas junções de Grötzsch de 9, 11 e 12 peças (acréscimo de 2026-11-22)

Ordem do dono em chat, 2026-11-22 ("Sim, varrer"). Duas etapas, da pasta `experimentos/`.

Etapa 1: `Z:t:sp:5` para t = 9, 11, 12 e sp = 1..30 (90 grafos), referência da §75 com `timeout 20`, lendo
"guloso X, teto Y". 58 deram teto = guloso. Nos outros 32, ou o teto passou do guloso, ou a corrida passou de 20 s.
Saída crua no scratchpad da sessão, `c77/varre.txt`.

Etapa 2: os 32, com `ADAPTA_UMA` = 0 e 1, pelo comando da §76 (`conta-consultas.js`, `LIMITE=3600000`). Tabela por
`c77/t77.js`. "sem" e "com" são consultas de aresta; "com/pior" divide pelo pior caso da §75, 9449561139.

**M203.** Dois grafos não terminaram em uma hora em nenhuma das duas versões: `Z:11:10:5` e `Z:12:16:5` ("NINGUEM",
3600007 a 3600014 ms). Os outros 30 terminaram com ω = guloso nas duas versões.

| grafo | guloso/teto | ω | sem | com | com/sem | com/pior |
|---|---|---|---|---|---|---|
| `Z:11:22:5` | 22/24 | 22 | 58855823613 | 60702859607 | 1,031 | 6,424 |
| `Z:12:24:5` | 24/26 | 24 | 15989074112 | 15989074112 | 1,000 | 1,692 |
| `Z:12:4:5` | 24/26 | 24 | 10606237573 | 14684024496 | 1,384 | 1,554 |
| `Z:12:6:5` | 24/26 | 24 | 23939903180 | 14320192647 | 0,598 | 1,515 |
| `Z:11:28:5` | 22/24 | 22 | 16600422224 | 14192978973 | 0,855 | 1,502 |
| `Z:12:9:5` | 24/26 | 24 | 24584023229 | 13901598652 | 0,565 | 1,471 |
| `Z:11:25:5` | 22/24 | 22 | 2569015962 | 12271985166 | 4,777 | 1,299 |
| `Z:11:24:5` | 22/24 | 22 | 12708244361 | 11158675048 | 0,878 | 1,181 |
| `Z:12:14:5` | 24/26 | 24 | 8615620755 | 10124718463 | 1,175 | 1,071 |
| `Z:12:7:5` | 24/26 | 24 | 46571819665 | 7225039019 | 0,155 | 0,765 |
| `Z:11:6:5` | 22/24 | 22 | 28317943872 | 7164784504 | 0,253 | 0,758 |
| `Z:9:30:5` | 18/20 | 18 | 532339676 | 6137574409 | 11,529 | 0,650 |
| `Z:12:25:5` | 24/26 | 24 | 10372669233 | 5267130016 | 0,508 | 0,557 |
| `Z:9:23:5` | 18/20 | 18 | 19206446949 | 5017254552 | 0,261 | 0,531 |
| `Z:11:18:5` | 22/24 | 22 | 4833713168 | 4682129777 | 0,969 | 0,495 |
| `Z:12:12:5` | 24/26 | 24 | 6446915799 | 4523032555 | 0,702 | 0,479 |
| `Z:12:13:5` | 24/26 | 24 | 4379401960 | 4379401960 | 1,000 | 0,463 |
| `Z:9:1:5` | 18/20 | 18 | 1710026580 | 3585562549 | 2,097 | 0,379 |
| `Z:12:27:5` | 24/26 | 24 | 2805690389 | 2805690389 | 1,000 | 0,297 |
| `Z:12:5:5` | 24/26 | 24 | 5210736227 | 2714080091 | 0,521 | 0,287 |
| `Z:9:9:5` | 18/20 | 18 | 2787652473 | 2537847699 | 0,910 | 0,269 |
| `Z:11:13:5` | 22/24 | 22 | 2018351628 | 1925572967 | 0,954 | 0,204 |
| `Z:11:19:5` | 22/24 | 22 | 1931122873 | 1765465368 | 0,914 | 0,187 |
| `Z:9:4:5` | 18/20 | 18 | 3696545091 | 1268665921 | 0,343 | 0,134 |
| `Z:11:20:5` | 22/22 | 22 | 816050093 | 816050093 | 1,000 | 0,086 |
| `Z:9:18:5` | 18/20 | 18 | 1722470864 | 1422266449 | 0,826 | 0,151 |
| `Z:12:1:5` | 24/26 | 24 | 960743641 | 964076995 | 1,003 | 0,102 |
| `Z:12:18:5` | 24/26 | 24 | 477247931 | 440907613 | 0,924 | 0,047 |
| `Z:9:22:5` | 18/20 | 18 | 478766990 | 386041121 | 0,806 | 0,041 |
| `Z:9:10:5` | 18/20 | 18 | 126871844 | 152040347 | 1,198 | 0,016 |

**M204.** O pior caso da §75 não é o pior desta família. Dos 30 que terminaram, 11 passam de 9449561139 sem
`ADAPTA_UMA` e 9 com ela. O maior, `Z:11:22:5`, gasta 6,228 vezes esse valor sem a opção e 6,424 com ela. Os 38 grafos
das §§74–75 não traziam nenhuma destas junções. Contas por `node -e` sobre a tabela.

**M205.** `ADAPTA_UMA` nesta família: das 30 razões, 8 pioram, 18 melhoram e 4 empatam. Mediana 0,924, mínimo 0,155
(`Z:12:7:5`), máximo 11,529 (`Z:9:30:5`, que fica em 0,650 do pior antigo). No pior grafo, `Z:11:22:5`, a opção piora
1,031. Soma das consultas com/sem: 0,727.

**M206.** [juizo] A busca da §76 era para quebrar `ADAPTA_UMA`, e o que caiu foi a régua. Sem contar os dois que não
terminam, o pior caso medido passa a ser `Z:11:22:5`, e lá a opção quase não muda nada (1,031). Por pior caso ela não
ganha nem perde de forma clara. A referência fica como está, e o alvo passa a ser esta família. Não medido: quanto os dois
que não terminam custam de fato, e em que passo m o custo de `Z:11:22:5` se concentra.

## 78. Onde vai o custo de `Z:11:22:5` (acréscimo de 2026-11-23)

Ordem do dono em chat, 2026-11-22 ("Sim, medir"). Perfil por passo lido das saídas da §77 (`c77/Z_11_22_5-r200.txt` e
`-junto.txt`). Comparação nova, da pasta `experimentos/`:

```
ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1 SO_ESC=1 LIMITE=3600000 node conta-consultas.js Z:11:22:5
```

**M207.** Guloso 22, teto 24, ω = 22. A descida faz dois passos, m = 24 e m = 23, e os dois terminam com 0 vivos. Sem
`ADAPTA_UMA`, o passo m = 24 leva 1438860082 dos 1689487689 nós (0,852) e 2741970 dos 3137823 ms (0,874). A busca
quase não conta: 417 consultas de 58855823613. Com a opção, o passo m = 24 é igual (mesmos 1438860082 nós). O conversor
só dá consultas por corrida, então a parte por passo está em nós e ms, que não são régua (§74); fica como pista.

**M208.** O passo m = 24 não decide nada aqui: o passo m = 23 sozinho mata todos os vértices, e isso já prova ω ≤ 22.
Testar primeiro m = k + 1 (`ESCADA=hibrido`, "primeiro descascar" com m = 23) deu 7783819824 consultas, 0 na busca, ω = 22.
É 0,128 do custo da descida com `ADAPTA_UMA` (60702859607) e 0,824 do pior caso da §75. Contas por `node -e`.

**M209.** [juizo] Nesta família ω = guloso nos 30 que terminaram (M203), e a descida paga o topo à toa. A §45 escolheu
descer por causa dos grafos em que ω passa do guloso; ali começar por k + 1 erra. Em corrida só de consultas não há como
ter as duas ao mesmo tempo de graça. Falta medir `hibrido` nos 38 e nos 32 desta família, para ver o pior caso das duas
ordens lado a lado.

## 79. `k + 1` primeiro (`hibrido`) contra a descida, nos 38 e nos 32 (acréscimo de 2026-11-23)

Ordem do dono em chat, 2026-11-23 ("Sim, medir"). Da pasta `experimentos/`, um processo por item (`todos`, cada J:, cada P:,
cada Z: da §77):

```
ESCADA=hibrido GULOSO=busca ORDENS=3 ORDENS_DESCE=1 ADAPTA=20 LARGURA=8 TENTA_R=200 ADAPTA_UMA=1 SO_ESC=1 LIMITE=3600000 node conta-consultas.js <item>
```

A coluna "desce" vem das saídas da §75 (os 38) e da §77 (os 32, versão com `ADAPTA_UMA`). Tabela e contas por
`c79/t79.js` e `node -e` no scratchpad da sessão. "-" = não terminou em uma hora.

| grafo | ω desce | ω hibrido | desce | hibrido | hibrido/desce |
|---|---|---|---|---|---|
| `Z:12:16:5` | - | - | não termina | não termina | ? |
| `Z:11:10:5` | - | 22 | não termina | 129351622533 | ? |
| `Z:12:7:5` | 24 | 24 | 7225039019 | 42484953162 | 5,880 |
| juncao de 10 plantado(30,0.7,10) | 99 | 99 | 5390669914 | 27875860372 | 5,171 |
| `Z:11:6:5` | 22 | 22 | 7164784504 | 25476033535 | 3,556 |
| juncao de 6 plantado(40,0.7,11) | 69 | 69 | 9449561139 | 19263215157 | 2,039 |
| `Z:9:23:5` | 18 | 18 | 5017254552 | 17786091305 | 3,545 |
| juncao de 8 plantado(40,0.7,12) | 101 | 101 | 7426563157 | 17475253149 | 2,353 |
| juncao de 4 plantado(60,0.6,11) | 44 | 44 | 1629685583 | 16186419174 | 9,932 |
| `Z:12:6:5` | 24 | 24 | 14320192647 | 12152677668 | 0,849 |
| `Z:12:9:5` | 24 | 24 | 13901598652 | 11823864829 | 0,851 |
| juncao de 4 plantado(50,0.7,13) | 50 | 50 | 2173162048 | 8775852369 | 4,038 |
| `Z:12:24:5` | 24 | 24 | 15989074112 | 8461548844 | 0,529 |
| `Z:11:22:5` | 22 | 22 | 60702859607 | 7783819824 | 0,128 |
| `Z:11:24:5` | 22 | 22 | 11158675048 | 6792548757 | 0,609 |
| `Z:12:14:5` | 24 | 24 | 10124718463 | 6429963346 | 0,635 |
| `Z:12:4:5` | 24 | 24 | 14684024496 | 6420698861 | 0,437 |
| `Z:12:25:5` | 24 | 24 | 5267130016 | 6383042834 | 1,212 |
| juncao de 4 plantado(40,0.7,11) | 45 | 45 | 1898848003 | 5784538910 | 3,046 |
| G(120,0.8) | 21 | 21 | 8897938683 | 3966276757 | 0,446 |
| `Z:12:5:5` | 24 | 24 | 2714080091 | 3551190200 | 1,308 |
| `Z:11:28:5` | 22 | 22 | 14192978973 | 3514019976 | 0,248 |
| `Z:12:12:5` | 24 | 24 | 4523032555 | 3271769825 | 0,723 |
| `Z:9:4:5` | 18 | 18 | 1268665921 | 2841628838 | 2,240 |
| `Z:11:18:5` | 22 | 22 | 4682129777 | 2663949626 | 0,569 |
| `Z:12:13:5` | 24 | 24 | 4379401960 | 2320554952 | 0,530 |
| `Z:9:9:5` | 18 | 18 | 2537847699 | 2154231462 | 0,849 |
| G(100,0.85) | 24 | 24 | 1331707693 | 1808663003 | 1,358 |
| `Z:12:27:5` | 24 | 24 | 2805690389 | 1580288550 | 0,563 |
| `Z:11:13:5` | 22 | 22 | 1925572967 | 1491722345 | 0,775 |
| `Z:11:25:5` | 22 | 22 | 12271985166 | 1416893578 | 0,115 |
| `Z:11:19:5` | 22 | 22 | 1765465368 | 1309218766 | 0,742 |
| `Z:9:18:5` | 18 | 18 | 1422266449 | 1204375665 | 0,847 |
| juncao de 8 G(30,0.7) | 72 | 72 | 5696992948 | 1072072537 | 0,188 |
| juncao de 6 G(30,0.7) | 54 | 54 | 2654221260 | 1004608688 | 0,378 |
| juncao de 4 G(40,0.5) | 26 | 26 | 1000831058 | 1000830341 | 1,000 |
| juncao de 8 plantado(30,0.7,11) | 87 | 87 | 500278974 | 988310993 | 1,976 |
| `Z:9:1:5` | 18 | 18 | 3585562549 | 942068564 | 0,263 |
| `Z:11:20:5` | 22 | 22 | 816050093 | 816050093 | 1,000 |
| juncao de 8 plantado(30,0.7,10) | 79 | 79 | 798735046 | 798735046 | 1,000 |
| juncao de 7 G(30,0.7) | 63 | 63 | 4294318693 | 798202374 | 0,186 |
| G(100,0.75) | 17 | 17 | 373457192 | 569841573 | 1,526 |
| `Z:12:1:5` | 24 | 24 | 964076995 | 552335636 | 0,573 |
| juncao de 10 Grotzsch | 20 | 20 | 1522950019 | 513876141 | 0,337 |
| juncao de 4 G(60,0.6) | 36 | 36 | 402974268 | 402974268 | 1,000 |
| juncao de 6 G(40,0.7) | 60 | 60 | 374689326 | 374689326 | 1,000 |
| juncao de 16 Grotzsch | 32 | 32 | 328766695 | 328766695 | 1,000 |
| `Z:9:22:5` | 18 | 18 | 386041121 | 319198240 | 0,827 |
| `Z:12:18:5` | 24 | 24 | 440907613 | 313640156 | 0,711 |
| `Z:9:30:5` | 18 | 18 | 6137574409 | 308882713 | 0,050 |
| juncao de 4 G(50,0.7) | 44 | 44 | 287824524 | 287824524 | 1,000 |
| juncao de 6 G(40,0.5) | 41 | 41 | 253328745 | 253328745 | 1,000 |
| plantado n=120 p=0.8 s=26 | 26 | 26 | 242860714 | 242860714 | 1,000 |
| juncao de 4 G(40,0.7) | 40 | 40 | 111979094 | 111979094 | 1,000 |
| `Z:9:10:5` | 18 | 18 | 152040347 | 95105772 | 0,626 |
| juncao de 15 Grotzsch | 30 | 30 | 84419875 | 84419875 | 1,000 |
| juncao de 13 Grotzsch | 26 | 26 | 83760649 | 83760649 | 1,000 |
| juncao de 4 G(30,0.7) | 36 | 36 | 197756950 | 77403970 | 0,391 |
| G(80,0.75) | 16 | 16 | 75391012 | 63122091 | 0,837 |
| juncao de 14 Grotzsch | 28 | 28 | 49903333 | 49903333 | 1,000 |
| juncao de 12 Grotzsch | 24 | 24 | 38747432 | 38747432 | 1,000 |
| juncao de 8 G(15,0.6) | 40 | 40 | 36436046 | 36436046 | 1,000 |
| juncao de 6 G(20,0.7) | 48 | 48 | 27837483 | 27837483 | 1,000 |
| G(70,0.7) | 13 | 13 | 22921733 | 24821049 | 1,083 |
| juncao de 4 H_3 | 12 | 12 | 21222235 | 21222235 | 1,000 |
| juncao de 3 H_4 | 12 | 12 | 20847893 | 20847893 | 1,000 |
| juncao pura de 10 Grotzsch | 20 | 20 | 19678464 | 19678464 | 1,000 |
| juncao de 4 plantado(30,0.7,11) | 44 | 44 | 15719340 | 15719340 | 1,000 |
| juncao de 8 Grotzsch | 16 | 16 | 15563172 | 15563172 | 1,000 |
| juncao de 4 G(20,0.7) | 32 | 32 | 5191961 | 5191961 | 1,000 |

**M210.** Mesmo ω nos 68 grafos em que as duas terminam. `Z:11:10:5`, que não termina descendo, termina com `hibrido`
(ω = 22, 129351622533 consultas). `Z:12:16:5` não termina em nenhuma das duas.

**M211.** Nos 68 pares: `hibrido` piora 16, melhora 31 e empata 21; mediana 1,000, mínimo 0,050 (`Z:9:30:5`), máximo
9,932 (`P:4:60:0.6:11`). Os plantados, em que ω passa do guloso, são os que pioram mais (de 1,976 a 9,932), como a §45 dizia.

**M212.** Pior caso nos 68 pares: descendo, 60702859607 (`Z:11:22:5`); com `hibrido`, 42484953162 (`Z:12:7:5`), 0,700
do da descida. Pegando por grafo a menor das duas, o pior é 12152677668 (`Z:12:6:5`).

**M213.** [hipotese] A corrida completa (as duas ordens em threads, para na primeira que acaba) gastaria perto de 2 × a
menor das duas: 2 × 12152677668 = 0,400 do pior descendo, nos 68 pares. Não medido: o conversor conta uma thread só, e a
corrida completa ainda não foi rodada por consultas.

**M214.** [juizo] Nenhuma das duas ordens sozinha manda no pior caso: a descida perde nos Grötzsch, o `hibrido` perde nos
plantados. Com os 70, o pior medido passa a ser `Z:11:10:5`, 129351622533 com `hibrido` (2,131 do pior descendo dos 68),
e `Z:12:16:5` fica sem número. A referência continua a da §75 até a corrida das duas ser medida.

## 80. As duas ordens correndo juntas, contadas por consultas (acréscimo de 2026-11-24)

Ordem do dono em chat, 2026-11-23 ("Sim, medir"). Etapa 1 de [[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]].

**Definição.** Na corrida completa o teto roda uma vez, e depois as duas ordens (`desce` e `hibrido`) andam juntas até a
primeira acabar. Contada em consultas, com as duas avançando consulta a consulta, o custo é
T + 2 · min(d − T, h − T), em que T é o custo do teto, d o da descida e h o do `hibrido`. Essa conta é determinística. A
corrida real por threads anda pelo relógio, que não é régua (§68, §74).

**Ferramenta.** `conta-consultas.js` passou a imprimir "consultas no teto" e aceita `SO_TETO=1`, que para logo depois do teto.
Com ela, o ω impresso é só o guloso e não vale como resultado. A entrada 88 do histórico desta nota registra essa mudança
da ferramenta, feita antes de a §80 existir. T veio de `SO_TETO=1 ESCADA=hibrido …` com os mesmos envs da §79. d e h vêm das
§§75, 77 e 79, mais `Z:11:10:5` descendo sem o limite de uma hora (`LIMITE=86400000`), que deu 127719858276 consultas, ω = 22.
Contas por `c80/t80.js` e `node -e` no scratchpad da sessão.

**M215.** `Z:12:16:5` sem limite morreu nas duas ordens depois de cerca de 7 h, sem imprimir nada (o `xargs` saiu com 4). A
causa não foi medida. Está rodando de novo, com `--max-old-space-size=8192`. Os números abaixo são dos outros 69.

As 12 corridas mais caras:

| grafo | T (teto) | d (desce) | h (hibrido) | corrida | corrida ÷ min(d, h) |
|---|---|---|---|---|---|
| `Z:11:10:5` | 30802164828 | 127719858276 | 129351622533 | 224637551724 | 1,759 |
| `Z:12:6:5` | 333779632 | 14320192647 | 12152677668 | 23971575704 | 1,973 |
| `Z:12:9:5` | 151916632 | 13901598652 | 11823864829 | 23495813026 | 1,987 |
| juncao de 6 plantado(40,0.7,11) | 560353600 | 9449561139 | 19263215157 | 18338768678 | 1,941 |
| `Z:12:24:5` | 601257717 | 15989074112 | 8461548844 | 16321839971 | 1,929 |
| `Z:11:22:5` | 93522653 | 60702859607 | 7783819824 | 15474116995 | 1,988 |
| `Z:12:7:5` | 165420792 | 7225039019 | 42484953162 | 14284657246 | 1,977 |
| juncao de 8 plantado(40,0.7,12) | 902148070 | 7426563157 | 17475253149 | 13950978244 | 1,879 |
| `Z:11:6:5` | 854261939 | 7164784504 | 25476033535 | 13475307069 | 1,881 |
| `Z:11:24:5` | 885201936 | 11158675048 | 6792548757 | 12699895578 | 1,870 |
| `Z:12:14:5` | 514501149 | 10124718463 | 6429963346 | 12345425543 | 1,920 |
| `Z:12:4:5` | 1989576930 | 14684024496 | 6420698861 | 10851820792 | 1,690 |

**M216.** O pior dos 69 é `Z:11:10:5` nas três formas. Descendo: 127719858276; `hibrido`: 129351622533 (1,013 da descida);
corrida: 224637551724 (1,759 da descida). Só o teto custa 30802164828 ali, 0,241 da descida.

**M217.** A corrida piora o pior caso. Ela paga até 2 vezes a ordem que vence (máximo de corrida ÷ min(d, h) nos 69: 1,991).
Isso só compensa quando uma das ordens é muito pior que a outra. No pior grafo as duas custam quase o mesmo, e a corrida
paga o dobro. Sem `Z:11:10:5`, a corrida ficaria em 23971575704, que é 0,395 do pior descendo da §79. Mas o pior caso
inclui `Z:11:10:5`.

**M218.** [juizo] Pelo pior caso dos 69, a descida da §75 fica como referência, e fica **congelada** pelo roteiro. Ela
ganha do `hibrido` por pouco (1,013) e da corrida por muito (1,759). A M213 (corrida perto de 2 × a menor) está certa como
conta, mas a conclusão de que a corrida baixaria o pior caso caiu: o pior caso mudou de grafo com a §77 e a §80. Ainda
aberto: o número do `Z:12:16:5`.

## 81. Structions de Krpan-Povh contadas por consultas nos 70 (acréscimo de 2026-11-24)

Pedido do dono em chat, 2026-11-24 ("Sim, rodar nos 70", depois "Sim, contar"). Tudo em
[[research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md]] §6 e §7. A peça é **de Krpan e Povh**
(arXiv:2607.11726), não do lab. Saídas em `experimentos/krpan-povh/`.

**M219.** A struction deles, reescrita em `struction-contada.js` e contada como na §74, certifica ω sozinha em 43 dos 70.
O ω é igual ao do lab nos 42 que têm ω no lab, e o estado final bate com o registro deles nos 70 (`comparar-struction.saida.txt`). Isso
inclui `Z:11:10:5`, com 5734582 consultas contra 127719858276 descendo, e `Z:12:16:5`, com ω = 24 e 8167204 consultas.
O que a M215 deixa aberto continua aberto: o custo da descida e do `hibrido` em `Z:12:16:5`. A struction dá o ω, não
esse custo.

**M220.** "Struction, senão a descida da §75 no grafo original" tem pior caso de 9457280031 nos 70, na junção de
6 plantado(40,0.7,11). São 0.0740 do pior caso congelado (M216), que é o máximo dos 69; o d de `Z:12:16:5` não é conhecido. É o máximo
sobre 70 grafos fixos, não um pior caso adversarial. [juizo] A referência da §75 continua congelada pelo
roteiro. Trocá-la por esse algoritmo é decisão de outra etapa, e pede citar o artigo.

## 82. Só literatura contra struction + descida, nos 70 (acréscimo de 2026-11-26)

Ordem do dono em chat ("Sim, comparar", 2026-11-24; "Sim, medir isso", 2026-11-26). Etapa 3 de
[[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]].

**Como.** `experimentos/literatura-consultas.js` (novo) roda, na régua da §74, três B&B das variantes de
`literatura-bbmc-variantes.js`: o "nosso BBMC" do lab, STD (≈ BBMC) e SEL+X (≈ BBMCX_S), de San Segundo et al. 2016
(cabeçalho daquele script). A reimplementação é do lab, não o código dos autores (X14 segue pendente). Cada "x & N[v]" ou
"x & ~N[v]" conta |x| consultas, as que uma versão sem bits faria; a preparação conta cada leitura de adj. Limite
`CAP=1.3e11` por grafo e método, acima do pior caso congelado (127719858276, M216). Os grafos são os 70 da §79, gravados por
`DUMP=<pasta> node corrida-final.js <itens>` (modo novo em `corrida-final.js`). Conferência: `CONFERE=1` dá ω igual à
força bruta nos 6 métodos em 117 de 117 grafos pequenos. A struction é a da §81 (`comparar-struction.saida.txt`).
Junção por `c81/t82.js` no scratchpad da sessão. "S + X" = struction e, se ela não certificar, X no grafo original, como na M220.

**M221.** ω igual ao do lab em todo grafo e método que terminou (`t82.js`: "ω diverge: nenhum").

**M222.** Sozinhos, os três B&B passam do limite em parte dos 70: nosso BBMC em 29, STD em 7, SEL+X em 3 (junções de Grötzsch
e de plantados). A struction tira as de Grötzsch. Mesmo com ela, S + SEL+X passa do limite em 1 grafo, a junção de
6 G(40,0.7); S + STD em 3; S + nosso BBMC em 3.

**M223.** Pior caso nos 70, de cada algoritmo com struction na frente:

| algoritmo | pior caso | grafo |
|---|---|---|
| S + descida da §75 | 9457280031 | junção de 6 plantado(40,0.7,11) |
| S + SEL+X | > 1,3e11 | junção de 6 G(40,0.7) |
| S + STD | > 1,3e11 | junção de 4 G(60,0.6) |
| S + nosso BBMC | > 1,3e11 | junção de 10 plantado(30,0.7,10) |

Os 10 mais caros de S + SEL+X (struction certifica? / S + descida / S + nosso BBMC / S + STD / S + SEL+X):

| grafo | cert. | S + desce | S + nosso BBMC | S + STD | S + SEL+X |
|---|---|---|---|---|---|
| juncao de 6 G(40,0.7) | não | 382368897 | > 1,3e11 | > 1,3e11 | > 1,3e11 |
| juncao de 8 G(30,0.7) | não | 5843741172 | > 1,3e11 | > 1,3e11 | 127982053577 |
| juncao de 4 G(60,0.6) | não | 411303174 | 98412667659 | > 1,3e11 | 95442674674 |
| juncao de 4 G(50,0.7) | não | 292471519 | 10815726668 | 25533516877 | 17023258793 |
| juncao de 7 G(30,0.7) | não | 4378394579 | 90317868199 | 41249967380 | 14442012309 |
| juncao de 6 G(30,0.7) | não | 2719408600 | 7663873478 | 9256559475 | 4730713551 |
| juncao de 6 G(40,0.5) | não | 261422611 | 45512782577 | 10907614201 | 3850187833 |
| juncao de 4 plantado(60,0.6,11) | não | 1638051711 | 176684485 | 582853955 | 372280783 |
| juncao de 4 G(40,0.7) | não | 114366748 | 590851906 | 450332149 | 326885595 |
| juncao de 10 plantado(30,0.7,10) | não | 5405245824 | > 1,3e11 | 31743502 | 322251815 |

Na junção de 6 G(40,0.7), S + descida gasta 382368897, que é 0,040 do seu próprio pior caso. Só literatura fica acima de
13,746 vezes esse pior caso (> 1,3e11 ÷ 9457280031, por `node -e`).

**M224.** Nos 27 que a struction não certifica, SEL+X gasta menos que a descida em 19, e STD também em 19. A literatura ganha
na maioria dos grafos e perde no pior. Correr a descida e um B&B juntos (S + 2 · min, como na §80) dá pior caso
11540734120 com STD ou SEL+X (junção de 8 G(30,0.7)), 1,2203 de S + descida: o dobro pesa mais que o ganho.

**M225.** [juizo] Nesta régua e nestes 70 grafos, a descida da §75 não é superada pelos B&B da literatura reimplementados
aqui: com a struction na frente, ela dá o menor pior caso medido, e o "só literatura" fica mais de 13 vezes acima. A peça
que derrubou o pior caso foi externa (structions de Krpan-Povh, §81); a descida aguenta as junções de grafos sorteados,
em que os B&B estouram. Limites: reimplementação, não o código dos autores (X14); o limite de 1,3e11 esconde quanto os
B&B passam; 70 grafos fixos, não um adversário; a escada que desce tem precedência em Krpan-Povh (§81).

> **Nota (2026-11-26, revisor subagente Sonnet; nada bloqueante):**
> - **Rótulo.** O 13,746 da M223 e o "mais de 13 vezes" da M225 comparam **S + literatura** com **S + descida**, e não a
>   literatura sozinha. Sem struction, a literatura fica só em ≥ 1,018 do pior da descida sozinha (> 1,3e11 contra
>   127719858276, M216).
> - **Piso.** Esse 13,746 é **piso**, porque os três B&B batem no limite. SEL+X na junção de 6 G(40,0.7) parou no limite
>   depois de 17185414 ms (`lit.txt`, coluna ms).
> - **Viés a favor da descida.** A descida foi ajustada nesses mesmos grafos (§54, §76, §77); a literatura não foi.
> - **"Nosso BBMC" não é da literatura:** ordem por grau decrescente, e não MDL. A literatura que conta é STD e SEL+X.
> - **Conferido pelo revisor:** a junção refeita sem `t82.js` reproduz a M222–M224. São 169 comparações de ω com o lab, sem
>   divergência. O vazamento de contagem do complemento na descida foi medido em `J:3:30:0.6`: +130 consultas sobre
>   51689192, ou 0,0003%.

## 83. Etapa 4: o número da aresta vê a junção? (acréscimo de 2026-11-26)

Ordem do dono em chat, 2026-11-26 ("Sim, etapa 4"). Etapa 4 de [[research/labs/clique-maximo-espacos/roteiro-2026-11-23.md]].

**A pergunta, vinda da engenharia.** Nos 70 grafos, o pior caso da descida veio de junções de Grötzsch (§77–§80), e a
struction de Krpan-Povh as resolve barato (§81). [hipotese de `literatura-krpan-povh-2026-11-24` §6, item 3] Ela ganha porque o complemento de uma
junção é a união das peças. Na linha do lab, o número da aresta uv é x²·C(G[W]), com W = N(u) ∩ N(v) (identidade da
aresta, `aresta-pascal-vizinhanca` §1). A pergunta é: **o número da aresta já carrega a estrutura de junção, localmente,
nas arestas desses grafos?**

**Lema (fatoração do número da aresta).** Se o complemento de G[W] tem componentes W1, …, Wr, então
C(G[W]) = C(G[W1]) · … · C(G[Wr]), e ω(W) = ω(W1) + … + ω(Wr).
*Prova.* Vértices de componentes diferentes do complemento não são ligados no complemento, então são vizinhos em G.
Assim, um conjunto S ⊆ W é clique em G se e só se cada S ∩ Wi é clique em G[Wi]. Escolher um clique em cada Wi, de forma
independente, dá todo clique de G[W] uma única vez. Isso é o produto dos polinômios. O grau de um produto é a soma dos
graus. ∎ (É o P12 de `claims-certas`, aplicado dentro da vizinhança comum de uma aresta.)

**Como se mediu.** `experimentos/aresta-fatora.js` (novo) lê os grafos gravados por `DUMP` (§82). Para cada aresta, ele
acha W e as componentes do complemento de G[W], contando consultas como na §74. Conferência:
`CONFERE=1 node aresta-fatora.js` dá "produto dos pedacos = polinomio do grafo em 400 de 400" (força bruta, n ≤ 12).
Comando: `node aresta-fatora.js <7 arquivos de c81/g2>`.

| grafo | arestas | fatoram | fração | r médio | r máx | maior pedaço ÷ |W| (média) |
|---|---|---|---|---|---|---|
| junção pura de 10 Grötzsch | 5645 | 5645 | 1.000 | 9.96 | 10 | 0.115 |
| `Z:11:10:5` | 6855 | 5290 | 0.772 | 2.60 | 5 | 0.874 |
| `Z:11:22:5` | 6855 | 3157 | 0.461 | 2.17 | 4 | 0.957 |
| junção de 8 G(30,0.7) | 27668 | 5407 | 0.195 | 2.23 | 6 | 0.966 |
| junção de 6 G(40,0.7) | 27280 | 2995 | 0.110 | 2.03 | 4 | 0.865 |
| junção de 6 plantado(40,0.7,11) | 27196 | 2479 | 0.091 | 2.02 | 4 | 0.864 |
| G(120,0.8) | 5723 | 0 | 0.000 | – | 0 | – |

(r = número de componentes do complemento de G[W], nas arestas que fatoram. Medir custou de 3418560 a 342282544
consultas por grafo, na mesma saída.)

**M226.** Na junção **pura**, todo número de aresta fatora, em cerca de 10 pedaços de cerca de 0.115 de W cada: a junção
inteira está visível em cada aresta.

**M227.** Tirar 20 arestas entre as peças apaga quase tudo isso. Nas junções perturbadas, a fração que fatora cai para
0.772 ou menos. Nas que fatoram, o maior pedaço fica com 0.864 a 0.966 de W, e os outros são pequenos. Então
ω(W) = Σ ω(Wi) quase não encolhe o problema. O pior grafo de S + descida, a junção de 6 plantado(40,0.7,11) (M220), é
o de menor fração: 0.091. No sorteado G(120,0.8), nenhuma aresta fatora.

**M228.** [juizo] Resposta ao primeiro teste: **não**. A fatoração exata do número da aresta vê a junção só quando ela
está intacta. As 20 arestas tiradas ligam as peças no complemento (M165), e a fatoração é exata, então ela quebra. A
struction não precisa da junção intacta e é por isso que ganha. [hipotese] A pergunta que fica para a etapa 4 é uma
fatoração **aproximada**: partir o complemento de G[W] tirando poucas arestas (um corte pequeno) e pagar pelo erro com
um termo de correção da identidade da aresta. Não testado.

> **Nota (2026-11-26, revisor subagente Sonnet): a M227 e a M228 caem.** Os 7 grafos da tabela foram escolhidos por mim
> e ficaram entre os de **menor** fração. Medido nos 70 (`ls c81/g2/*.json | xargs -0 -n 1 -P 10 node aresta-fatora.js`,
> resumo em `c81/fatora70.resumo.txt` no scratchpad da sessão), a fração de arestas que fatoram vai de 0 a 1, com mediana
> 0.519, e é ≥ 0.99 em 13 dos 70 grafos, todos junções de peças pequenas com 20 arestas tiradas (por exemplo `Z:12:5:5` e
> as junções de 13, 14 e 16 Grötzsch). "Tirar 20 arestas apaga quase tudo" é falso como regra. Também está errada a
> medida: o maior pedaço ÷ |W| esconde o ganho, que num custo exponencial vem do **número** de vértices fora do maior
> pedaço. As correções seguem.
>
> **Precedência** [de memória, não conferido]: o lema é folclore. É o caso "série" da decomposição modular: o complemento
> de uma junção é a união disjunta, e o polinômio de cliques de uma junção é o produto. O que é do lab é só a aplicação à
> vizinhança comum de cada aresta e esta medida.

**M229.** Medidas novas, sobre **todas** as arestas, em `aresta-fatora.js`: "fora do maior" (|W| − maior |Wi|) e o ganho
log2(2^|W| ÷ Σ 2^|Wi|), que é o que a fatoração pouparia se o custo fosse 2^tamanho. Nos 70, o ganho médio por aresta vai
de 0 a 81.4 bits, com mediana 3.16. São 15 grafos com ganho ≥ 10. Os 6 sorteados soltos dão 0.

**M230.** O ganho é grande nas junções de peças pequenas: Grötzsch (11 vértices) com de 10.27 a 39.8 bits em muitas sementes,
e junção de 6 G(20,0.7) com 9.31. Ele é pequeno nas junções de peças sorteadas maiores (30 a 60 vértices): de 0.02 a 5.88.
O pior grafo de S + descida, a junção de 6 plantado(40,0.7,11) (M220), dá 2.63. Os grafos que a struction não certifica
(§81) ficam todos em 5.88 ou menos.

**M231.** [juizo] No lugar da M228: o número da aresta vê a junção **localmente** quando as peças são pequenas, mesmo com
20 arestas tiradas, e quase não a vê quando as peças são grandes e sorteadas. Esse é o mesmo lugar em que a struction
falha. Então, nestes 70, a fatoração exata do número da aresta não alcança os grafos que hoje mandam no pior caso. A
pergunta da fatoração aproximada (M228, último período) continua a próxima, agora com um alvo: as junções de peças
sorteadas grandes.

## 84. Fatoração aproximada do número da aresta (acréscimo de 2026-11-26)

Ordem do dono em chat, 2026-11-26 ("Sim, testar"). Continua a M231.

**A ideia.** Na aresta uv, W = N(u) ∩ N(v) e H = complemento de G[W]. Corta-se em H o conjunto F das arestas xy **sem
vizinho comum em H**. O palpite é que as arestas tiradas entre as peças são assim, e as de dentro de uma peça sorteada
não. Os pedaços W1..Wr são as componentes de H − F.
- **Teto:** ω(W) ≤ Σ ω(Wi) vale para qualquer partição (regra das peças, §8).
- **Erro:** juntar um clique de cada Wi dá um clique de G[W] se ele não tiver par de F. Então Σ ω(Wi) − ω(W) ≤ τ(F) ≤ |F|.
- **Exato:** o clique ótimo de G[W] escolhe um conjunto independente do grafo de F. Ramificar sobre esses conjuntos dá,
  em cada ramo, uma junção exata, que fatora pelo lema da §83.

**Como se mediu.** `experimentos/aresta-fatora-aprox.js` (novo). Ele usa 100 arestas sorteadas por grafo (`rng(17)`) e
roda `AMOSTRA=100` nos 70 de `c81/g2`, 10 por vez. Para cada aresta mede:
- o corte |F|;
- a cota do erro, min(|F|, 2·emparelhamento guloso);
- os vértices fora do maior pedaço;
- log2 do número de ramos (conjuntos independentes do grafo de F, contados por componente);
- os **bits líquidos** = fora − log2(ramos), o que se pouparia se o custo fosse 2^tamanho, já pagando os ramos.

Conferência: `CONFERE=1` dá "omega <= soma dos pedacos <= omega + cobertura em 600 de 600 (com corte em 543)", por força
bruta com n ≤ 12. Resumo junto da coluna exata da M229 em `c81/aprox70.resumo.txt` (scratchpad da sessão).

| grafo | parte | corte |F| | erro ≤ | fora | log2 ramos | bits líquidos | exata (M229) |
|---|---|---|---|---|---|---|---|
| junção de 6 plantado(40,0.7,11) | 1 | 19.6 | 19.6 | 174.24 | 25.57 | 148.67 | 2.63 |
| junção de 6 G(40,0.7) | 1 | 21.47 | 21.47 | 175.02 | 27.29 | 147.73 | 3.15 |
| junção de 8 plantado(40,0.7,12) | 1 | 20.89 | 20.89 | 253.15 | 29.22 | 223.93 | 1.54 |
| junção de 8 G(30,0.7) | 1 | 59.49 | 46.22 | 171.19 | 59.21 | 111.98 | 1.45 |
| `Z:11:10:5` | 1 | 15.36 | 15.36 | 94.99 | 20.3 | 74.69 | 10.27 |
| junção pura de 10 Grötzsch | 1 | 0 | 0 | 84.35 | 0 | 84.35 | 81.4 |
| G(120,0.8) | 0.01 | 0.06 | 0.02 | 0.01 | 0.06 | −0.05 | 0 |
| G(100,0.85) | 0.77 | 8.59 | 3.32 | 1.66 | 8.15 | −6.49 | 0 |

(médias por aresta da amostra; "parte" = fração das arestas em que W se partiu)

**M232.** Nas 64 junções (todas menos os 6 sorteados soltos), W se parte em toda aresta da amostra em 63; na junção de 3 H_4, em 0.87, e os bits líquidos vão de
14.46 (junção de 3 H_4) a 223.93. A mediana dos 70 é 75.3. Em 64 grafos são ≥ 10 bits, e em 63 passam a fatoração exata
por mais de 5 bits.

**M233.** Nas junções de peças sorteadas grandes, que a fatoração exata não via (M230), a aproximada vê: o pior grafo de
S + descida passa de 2.63 para 148.67 bits. Ali o corte médio (19.6) fica perto das 20 arestas tiradas na montagem. Na
junção de 8 G(30,0.7) o corte é 59.49, maior que 20: o critério também corta arestas de dentro das peças. Isso custa ramos,
mas não quebra a exatidão.

**M234.** Nos sorteados soltos não há o que achar. W quase não se parte, e quando se parte (G(100,0.85)) os ramos custam
mais que o ganho: −6.49 bits.

**M235.** [juizo] O número da aresta, com a fatoração aproximada, vê a estrutura de junção em 63 dos 64 grafos-junção (e em 0.87 das arestas do outro)
destes 70, inclusive nos que a struction não certifica. Os limites são fortes:
- "bits líquidos" é um **modelo** de custo 2^tamanho, e não consultas medidas. A descida e os B&B não custam 2^tamanho
  nas peças.
- Os ramos ainda são 2^20 a 2^59 por aresta. Isso é exato, mas caro, e não foi medido contra a descida.
- O erro do teto sem ramificar (até 46 vértices de clique) torna o teto inútil para o descascar sem os ramos.
- O critério de corte é um palpite que acerta nessas montagens. Um adversário pode tirar arestas com vizinho comum.
- [hipotese] A mesma fatoração aproximada no grafo inteiro (W = V) talvez já baste, sem passar por cada aresta. Não testado.

Próximo teste: um ω(W) exato por ramos e pedaços, contado em consultas, contra o B&B em W, em arestas do pior grafo de S + descida.

> **Nota (2026-11-26, revisor subagente Sonnet; nada bloqueante, a matemática se sustenta):**
> - **Conferido pelo revisor.** O teto, a cota do erro e a exatidão por ramos se sustentam. Toda ausência entre pedaços
>   está em F. A exatidão foi testada em 1500 de 1500 grafos pequenos [relato: revisor, `scratchpad/rev/t1.js`]. A
>   CONFERE não é vazia: o erro é positivo em 438 dos 600 [relato: revisor, `t3.js`]. A tabela se reproduz em três linhas.
> - **Redação.** "corte |F|" na tabela é |Fx|, as cortadas que ficaram **entre** pedaços. É só sobre elas que o script mede
>   e ramifica.
> - **Os ramos estão contados a mais.** Basta ramificar sobre os conjuntos independentes **maximais** do grafo de F, e isso
>   continua exato. Em amostras do revisor, log2 dos ramos cai de 32.15 para 13.79 (junção de 4 G(30,0.7)) e de 38.13 para
>   12.76 (junção de 6 G(30,0.7)) [relato: revisor, `t4.js`, 30 arestas por grafo]. Então os "2^20 a 2^59" superestimam, e
>   os bits líquidos estão subestimados. Componentes do grafo de F com mais de 22 vértices entram como 2^tamanho, que é
>   cota superior: 9 componentes em 1050 arestas [relato: revisor, `t2.js`].
> - **O erro real é bem menor que a cota.** Na junção de 4 G(20,0.7), 25 arestas deram média 4.16 e máximo 7, contra cota
>   média 25.44 [relato: revisor, `t5.js`]. O "até 46" da M235 é cota, e não erro medido.
> - **"Vê" é forte demais.** M233 e M235 devem ser lidas como "o modelo de custo 2^tamanho indica". O modelo ignora que o
>   custo é a soma dos pedaços, e não só o maior, e usa a partição inicial em todo ramo. A mediana dos 70 é 75.095 (média
>   dos dois centrais, `awk` sobre `aprox70.resumo.txt`), e não 75.3. As 64 junções incluem as `Z:`.
> - **Precedência provável** [de memória, não verificada]: edição para cografo ou co-cluster editing, decomposição modular
>   aproximada, poda de arestas sem triângulo no complemento (tipo k-truss) e ramificação FPT por cobertura do grafo de
>   cortes. Buscar antes de reivindicar qualquer parte.

## 85. Truss de Krpan-Povh na descida: regra de aresta (d = 0) e de triângulo (d = 1) (acréscimo de 2026-11-26)

Pedido do dono em chat, 2026-11-26 ("finalize o que ficou em aberto"). É a parte (a) de `OP-996`: o truss com d > 0
baixa o pior caso de "struction, senão descida" (M220)?

**Achado de leitura, conferido com `grep -n -o -E "descascar\([^)]*\)" corrida-final.js`.** Antes desta seção, as quatro chamadas de `descascar` no
ramo das threads passavam `nivel = 1`, inclusive a da descida (hoje `corrida-final.js` l. 378, que passou a usar
`NIVEL_DESCE`). Ou seja, a referência congelada (§75, §80) só descasca **vértices**: é o (k, ω^u)-core de Krpan-Povh.
A regra de aresta do descascar (`corrida-final.js` l. 286; o corte está descrito na l. 1269 desta nota; é o truss com
d = 0) existe no código, mas estava desligada na descida.

**Como.**
- `corrida-final.js` ganhou `NIVEL_DESCE`. Sem a variável, ela vale 1, que é a referência.
  - `2` liga a regra de aresta que já existia.
  - `3` acrescenta uma regra nova de triângulo (d = 1): a aresta ab morre se nenhum triângulo abw tem vizinhança comum com
    teto ≥ m − 3. Ela roda só quando as regras de vértice e de aresta não mudam mais nada.
  - Um contador imprime quantas arestas a regra de triângulo testou e quantas matou.
- `experimentos/c85/rodar.sh` roda os níveis 2 e 3 nos 27 grafos da §79 que a struction não certifica (M219), com o
  comando da referência (§77, `ADAPTA_UMA=1`) e limite de 3 h por grafo. Os outros 43 não mudam o pior caso: a struction
  já os fecha.
- `experimentos/c85/juntar.js` junta o resultado com as consultas da struction (`c85/juntar.saida.txt`).
- **Controle:** sem a variável, `J:4:20:0.7` dá 5191961 consultas e `G(100` dá 373457192 e 1331707693, que são os números
  da §79, antes e depois de todas as edições.

**M236.** O ω é igual ao da §79 nos 27, nos dois níveis (conferido por script no scratchpad contra
`krpan-povh/comparar-struction.saida.txt`).

**M237.** O nível 3 dá **as mesmas consultas e o mesmo ω** que o nível 2 nos 27 (`c85/juntar.saida.txt`, última linha).
O contador da regra de triângulo dá **0 arestas testadas** em `J:4:30:0.7`, `G(70,0.7)`, `G(100,0.75)`,
`G(100,0.85)` e na junção de 6 plantado(40,0.7,11), o pior grafo (`c85/contador-triangulo.saida.txt`, rodado de novo depois
de o contador entrar; as corridas `c85/n3_*` são de antes do contador).
[juizo] A regra nunca recebe uma aresta viva: quando as regras de vértice e de aresta param, o grafo já está vazio, ou o
clique já foi achado.

**M238.** A regra de aresta (nível 2) dá as consultas da §79 em 23 dos 27 e **piora** os outros 4
(`c85/juntar.saida.txt`): G(100,0.75) 1.675×, G(100,0.85) 7.484×, G(120,0.8) 4.801× e a junção de 4 plantado(40,0.7,11)
1.150×. Nenhum melhora. O controle no nível 1 desses quatro reproduz a §79.

**M239.** Pior caso de "struction, senão descida" nos 70: no nível 1, 9457280031 (M220); nos níveis 2 e 3, 42718923496,
em G(120,0.8). São 4.517 vezes o pior caso do nível 1 (`node -p`).

**M240.** [juizo] Parte (a) de `OP-996`, pelo critério dela ("não baixa o pior caso"): **d = 0 morreu**, porque piora;
**d = 1 não foi exercitada**. Ela nunca recebeu aresta viva, porque nestes grafos o guloso já acha ω, a descida só testa
m > ω e, com a regra de aresta ligada, cada passo termina com 0 vivos `[relato: revisor subagente, 2026-11-26]`. Isso vale para qualquer regra a mais posta nesse lugar: o teste
não distingue d = 1 de nada. A solidez dela foi conferida por leitura, não por corrida. A descida da §75, só com vértices, fica como está. Limites:
- 27 grafos fixos;
- o d = 1 foi testado só como regra a mais no fim do descascar. Krpan-Povh usam o truss para certificar ω < k sozinho,
  sem a busca que a descida roda nos vivos, e isso não foi medido aqui;
- o teto é o do lab (`tPartido3`), não o DSatur nem o theta do artigo;
- `conta-consultas.js` conta `E.has(k(u, v))`, e as regras de aresta e de triângulo leem `E.has(k(u, a))` e
  `E.has(k(u, b))`, que ficam fora da conta. O custo dos níveis 2 e 3 está subcontado, o que não muda a conclusão: o
  nível 2 já piora (achado do revisor).

## 86. ω exato por pedaços, contado em consultas (acréscimo de 2026-11-27)

Número: a §85 é da outra sessão (truss de Krpan-Povh), escrita enquanto esta corria.

Ordem do dono em chat, 2026-11-26 ("Sim, medir"). É o "próximo teste" da §84.

**O método.** Para um conjunto W de vértices:
1. Lê todos os pares de W, cada leitura conta 1. Acha os pedaços e os cortes Fx como na §84.
2. Todo clique de G[W] evita os pares de Fx, porque são ausências. Então os vértices dele em V(Fx) formam um conjunto
   independente do grafo de Fx, contido num **maximal** I (nota do revisor da §84). Entre pedaços, fora de Fx, não há
   ausência. Logo ω(W) = max sobre I maximal de Σ ω(Wi − (V(Fx) − I)). Isso é exato.
3. Cada ω de pedaço vem de um B&B da literatura (SEL+X ou STD de `literatura-consultas.js`), com as consultas dele
   contadas. A preparação do B&B relê pares que o passo 1 já leu, e isso conta a mais, contra o método. Há memo por
   pedaço e poda pelo teto Σ ω(Wi inteiro).

**Como se mediu.** `experimentos/aresta-pedacos-exato.js` (novo). `literatura-consultas.js` passou a exportar os métodos
e o contador (`module.exports`, dentro do mesmo arquivo; o uso direto não mudou: `CONFERE=1` segue dando "117 de 117").
- Conferência: `CONFERE=1` dá "SEL+X por pedacos = forca bruta em 500 de 500 (com cortes entre pedacos em 449)", e o
  mesmo com `MET=STD`.
- Pior grafo de S + descida, inteiro: `MET=SEL+X node aresta-pedacos-exato.js inteiro <json>` e `MET=STD`.
- 20 arestas sorteadas desse grafo (`rng(17)`), W = N(u) ∩ N(v): `AMOSTRA=20 … arestas <json>`.
- Os 70 de `c81/g2`, inteiros, `CAP=2e10 MET=SEL+X`, `timeout 900`. Os 6 que estouraram o tempo (o B&B direto não
  acabou) rodaram de novo com `SO_PEDACOS=1`. Saídas em `c81/p85.txt`, `p85.txt.arestas`, `p85-70.txt`, `p85-6.txt`
  (scratchpad da sessão).

**Pior grafo de S + descida (junção de 6 plantado(40,0.7,11), n = 240), inteiro:**

| método | ω | consultas | razão |
|---|---|---|---|
| SEL+X direto | 69 | 82283385 | 1 |
| SEL+X por pedaços | 69 | 9362938 | 0.1138 |
| STD direto | 69 | 499933044 | 1 |
| STD por pedaços | 69 | 6557176 | 0.0131 |
| S + descida (§81, §82) | 69 | 9457280031 | — |

Os diretos repetem os números da §82. Pedaços: 6, maior 40, cortes 20, ramos 98304, memo 1124 entradas.
Por pedaços com SEL+X custa 0.000990 de S + descida; com STD, 0.000693 (`node -e`).

**Nas 20 arestas desse grafo:** ω igual nas 40 medidas (20 × 2 métodos). Somas: SEL+X 1412598040 direto contra 89434911
por pedaços (0.0633); STD 3623145741 contra 62931588 (0.0174). Por aresta, a razão vai de 0.0026 a 0.2720.

**Nos 70, inteiros, com SEL+X:**
- ω por pedaços igual ao de referência nos 70: 67 contra `lit.txt` da §82 (`c81/w85.js`), e 3 contra a corrida
  (linhas `FINAL`): junção de 15 Grötzsch (30), de 16 Grötzsch (32) e de 6 G(40,0.7) (60). Nas de 14 e 15 Grötzsch o
  direto bateu no `CAP`, e o script imprimiu "DIFERENTE" só por isso.
- **Pior caso por pedaços: 504637350**, na junção de 4 plantado(50,0.7,13). É 0.0534 do pior de S + descida
  (9457280031). Ali os pedaços são 3, com maior 100: o critério de corte juntou duas peças.
- Por pedaços fica abaixo do direto em 54 dos 64 que têm os dois, e acima em 10. A razão vai de 0.0000 a 37.9417
  (mediana 0.0002). Os dois piores: junção de 4 plantado(50,0.7,13) (37.9417) e junção de 4 G(30,0.7) (36.9553).
- Nos 6 que estouraram, por pedaços foi de 25517 consultas (16 Grötzsch) a 204011114 (6 G(30,0.7)). Ali o SEL+X direto
  da §82 custou de 4665526211 a mais de 1.3e11.
- A partição (ler todos os pares) chega a 0.6248 do custo por pedaços, nos grafos baratos.
- Correr os dois juntos e ficar com o primeiro que acabar daria no pior caso 2 × 204011114 = 408022228
  (junção de 6 G(30,0.7)). Isso é conta sobre as medidas, não corrida medida.

**M241.** Nestes 70, o ω exato por pedaços dá o ω certo em todos e tem pior caso 504637350 consultas, 0.0534 do de
S + descida. Nos grafos que mandavam no pior caso da literatura (junções de G(n,p) grandes), ele passa de 4.7e9 a
mais de 1.3e11 para no máximo 2.1e8.

**M242.** Não é ganho em todo grafo. Em 10 dos 64 ele custa mais que o SEL+X direto, até 37.9417 vezes, quando o corte
junta peças (maior pedaço de 100 em 200) ou quando há muitos ramos sobre pedaços médios.

**M243.** [juizo] Esta é a primeira medida em consultas em que o número por aresta (via a fatoração aproximada da
§84) muda o pior caso do lab. Os limites:
- O critério de corte é palpite que acerta nas montagens destes 70: "junção de peças, menos 20 arestas". Um adversário
  pode tirar arestas com vizinho comum no complemento. Aí o corte falha e o método vira o B&B direto, mais o custo da
  partição e dos ramos.
- O pior caso medido é sobre um conjunto escolhido pelo lab (estado-do-lab-2026-11-24 §7). Aqui ele ainda é a família
  que o método foi feito para ver.
- O teste usou W = V, e não o número de cada aresta. O ganho por aresta (0.0633 e 0.0174 nas somas) foi medido só no
  pior grafo.
- Precedência provável, não buscada: decomposição modular aproximada, edição para cografo, ramificação FPT sobre o grafo
  de cortes (nota da §84).

Próximo teste: o mesmo método contra um adversário, junções com arestas tiradas **com** vizinho comum no complemento.

> **Nota (2026-11-27, revisor subagente Sonnet; nada bloqueante. A exatidão e a contagem se sustentam, e os números
> principais se reproduzem):**
> - **Conferido pelo revisor.** O revisor reproduziu as linhas do pior grafo e da junção de 4 plantado(50,0.7,13) e
>   conferiu as contas. O teste próprio dele contra força bruta, inclusive com ausências com vizinho comum, não deu
>   nenhum erro [relato: revisor subagente, `scratchpad/rev86/t1.js` e `t2.js`]. O Bron–Kerbosch dele bate com a enumeração
>   bruta [relato: revisor subagente, `t3.js`].
> - **M243 sobe demais (corrigir).** O pior caso 504637350 é de ω(V) com W = V, um resolvedor exato do grafo inteiro. Não
>   é o número de uma aresta. Leia a M243 como: "o ω exato do grafo inteiro por pedaços (a hipótese do fim da M235, W = V)
>   muda o pior caso em consultas". O caso por aresta fica **pendente**. Só 20 arestas de um grafo foram medidas, sem
>   comparar com S + descida. A extrapolação do revisor, não medida, é ~1.2e11 se toda aresta fosse calculada [relato:
>   revisor subagente].
> - **Contagens erradas.** "54 dos 64, acima em 10" é **52 de 62** com o direto medido, acima em 10. Os outros 2 são as
>   junções de 14 e 15 Grötzsch, em que o direto passou do `CAP`. A mediana da razão é **0.000149**, e não 0.0002. As duas
>   contas saíram de `node -e` sobre `p85-70.txt` + `p85-6.txt`.
> - **Por que o ganho é tão grande.** Em 50 dos 70, o método para com 2 ramos ou menos (mesmo `node -e`). Isso acontece
>   porque Σ ω dos pedaços inteiros já é o ω, e a poda corta o resto. Nesses grafos ele custa a partição mais um B&B por
>   pedaço. Os 20 restantes têm todos os casos caros e as 10 pioras.
> - **"Vira o direto mais partição e ramos" subestima (M243).** A junção de 4 plantado(50,0.7,13), que não é adversário,
>   já custa 37.9417 vezes o direto. Num teste adversarial pequeno do revisor, com ausências com vizinho comum, a razão foi
>   3.29 [relato: revisor subagente, `adv.js`]. O teste com adversário é necessário.
> - **Redação.**
>   - O contador mede só consultas de aresta. O teste de vizinho comum, O(m³), e a enumeração dos ramos ficam de fora.
>     O tempo serve de controle: soma de 179975 ms por pedaços contra 8819839 ms direto [relato: revisor subagente,
>     `ms.js`].
>   - O pivô do Bron–Kerbosch maximiza |P ∩ N[u]|. Está correto, mas não é o padrão e é mais lento. Isso não muda as
>     consultas.
>   - O "0.6248 nos grafos baratos" é o máximo sobre os 64 de `p85-70.txt`, e não tem critério de "barato".
>   - A faixa por aresta é 0.0096 a 0.2720 com SEL+X e 0.0026 a 0.1101 com STD.
>   - Contra a descida sozinha, sem struction (127719858276, M216), o pior caso por pedaços é 0.0040 (`node -e`).
>   - Os dois piores casos são de grafos diferentes. "Correr os dois" é conta, não corrida medida.

## 87. ω por pedaços contra um adversário (acréscimo de 2026-11-27)

Ordem do dono em chat, 2026-11-27 ("Sim, testar"). É o "próximo teste" da §86.

**O adversário.** O corte da §84 só corta ausências **sem** vizinho comum no complemento. O adversário tira as 20
arestas entre peças de modo que cada uma tenha vizinho comum. A opção nova `ADVERSARIO` de `experimentos/corrida-final.js`
(`perturbaAdv`) faz isso de dois jeitos:
- **cereja**: y numa peça, x e z não vizinhos noutra; tira xy e zy (10 vezes);
- **triangulo**: x, y, z em três peças; tira xy, xz e yz (6 vezes, mais 1 cereja).

Desligado, nada muda: o grafo de controle gravado com a corrida nova é byte a byte o de `c81/g2` (`cmp`). Os três jeitos
tiram as mesmas 20 arestas em número: a contagem de arestas é igual nos três, em cada família (`node -e` sobre os JSON).

**Como se mediu.** As 6 famílias que mandaram na §86, com os dois adversários, gravadas por
`ADVERSARIO=<modo> DUMP=c81/g3 node corrida-final.js P:6:40:0.7:11,P:4:50:0.7:13,J:4:30:0.7,J:6:30:0.7,J:8:30:0.7,J:6:40:0.7`.
- Por pedaços: `SO_PEDACOS=1 CAP=2e10 node experimentos/aresta-pedacos-exato.js inteiro <json>`, 3 por vez →
  `c81/p87-ped.txt`.
- SEL+X direto: `CAP=2e10 node experimentos/literatura-consultas.js SEL+X <json>`, 3 por vez → `c81/p87-dir.txt`.
- O controle é a §86 (`p85-70.txt`, `p85-6.txt`). S + descida **não** foi medido nos adversários.

| família | modo | pedaços (maior) | por pedaços | SEL+X direto | razão |
|---|---|---|---|---|---|
| 4 G(30,0.7) | controle | 6 (59) | 370605240 | 10028478 | 36.9553 |
| | cereja | 4 (117) | 49621820 | 20910063 | 2.3731 |
| | triângulo | 5 (116) | 114012828 | 15460242 | 7.3746 |
| 4 plantado(50,0.7,13) | controle | 3 (100) | 504637350 | 13300349 | 37.9417 |
| | cereja | 1 (200) | 73412594 | 65097793 | 1.1277 |
| | triângulo | 1 (200) | 10926155 | 9809676 | 1.1138 |
| 6 G(30,0.7) | controle | 9 (88) | 204011114 | 4665526211 (§82) | — |
| | cereja | 7 (146) | 613589826 | 1109294585 | 0.5531 |
| | triângulo | — | > 2e10 | 982498679 | > 20.36 |
| 6 G(40,0.7) | controle | 6 (40) | 151094 | > 1.3e11 (§82) | — |
| | cereja | — | > 2e10 | > 2e10 | — |
| | triângulo | — | > 2e10 | > 2e10 | — |
| 6 plantado(40,0.7,11) | controle | 6 (40) | 9362938 | 82283385 | 0.1138 |
| | cereja | 1 (240) | 446952229 | 137068379 | 3.2608 |
| | triângulo | 1 (240) | 973849193 | 281909960 | 3.4545 |
| 8 G(30,0.7) | controle | 15 (58) | 36232219 | 127835305353 (§82) | — |
| | cereja | 10 (175) | 5358574214 | > 2e10 | < 0.27 |
| | triângulo | — | > 2e10 | > 2e10 | — |

(razões por `node -e`; ω igual nos 7 em que os dois terminaram)

**M244.** O adversário quebra o método. Nos 12 grafos adversários, o pior caso por pedaços passa de 2e10 consultas em 4.
Na §86, nos 70, o pior era 504637350; 2e10 é 39.6 vezes isso. Com o adversário, o corte junta as peças: o maior pedaço vai
de 40 para 240 na junção de 6 plantado(40,0.7,11).

**M245.** Contra o SEL+X direto, por pedaços perde em 6 dos 7 em que os dois terminaram (de 1.1138 a 7.3746 vezes) e ganha
em 1 (0.5531). Na junção de 6 G(30,0.7) com triângulos, perde por mais de 20.36 vezes. Na de 8 G(30,0.7) com cerejas, ganha
(5358574214 contra mais de 2e10).

**M246.** O adversário também é difícil para o SEL+X direto: 4 dos 12 passam de 2e10. Na junção de 6 G(40,0.7), o controle
já passava de 1.3e11 (§82). Então o adversário não cria grafos que só o método novo acha difíceis. Ele tira do método novo a
vantagem que ele tinha.

**M247.** [leitura, não medido] Com um pedaço só (as linhas "1 (200)" e "1 (240)"), por pedaços deveria custar o SEL+X direto
mais a partição. Mas custa de 1.1138 a 3.4545 vezes o direto. Lendo `aresta-pedacos-exato.js`, o pedaço único entra na ordem
da busca em profundidade da partição, e não na ordem dos rótulos. O SEL+X depende da ordem de entrada nos desempates. Isso
seria a mesma fraqueza da §50 (teto que depende dos rótulos). Não testado.

**M248.** [juizo] O ganho da §86 dependia do critério de corte acertar a montagem. Um adversário que tira as mesmas 20 arestas,
só que com vizinho comum no complemento, devolve o pior caso para a faixa do B&B direto, ou acima. A pergunta da etapa 4
("o número da aresta vê a junção?") fica assim: o critério "sem vizinho comum" vê a junção quando o ruído entre peças é
espalhado; ruído arrumado o esconde. Ver a junção nesse caso pede outro critério, por exemplo cortes que tolerem poucos
vizinhos comuns. Não testado.

Próximo teste, se o dono quiser: um critério de corte que aceite até c vizinhos comuns, contra este mesmo adversário.

> **Nota (2026-11-27, revisor subagente Sonnet; nada bloqueante):**
> - **Conferido pelo revisor.** O adversário faz o que diz. Nos 12 grafos: 20 arestas tiradas, nenhuma dentro de uma peça,
>   e todas com vizinho comum no complemento [relato: revisor subagente, `scratchpad/rev87/cf.js`]. O controle é igual ao de
>   `g2` (`cmp`). A tabela e as contagens 4 de 12, 6 de 7 e 4 de 12 se reproduzem.
> - **M247 agora é medida, e é verdadeira (corrigir).** Com os vértices na ordem da partição, o SEL+X direto custa
>   exatamente o B&B do "por pedaços" nos 4 casos de pedaço único [relato: revisor subagente, `rev87/perm.js part`]. O
>   arquiteto repetiu um caso: `node rev87/perm.js <4 plantado triângulo> eu.json part` e depois `literatura-consultas.js
>   SEL+X` dão 10906255. Isso é igual a 10926155 − 19900 (`node -e`). Então as razões das linhas "1 (200)" e "1 (240)",
>   de 1.1138 a 3.4545, são **só a ordem dos rótulos**, mais a partição.
> - **M245 corrigida.** Das 6 perdas, 4 são ordem. Sobram 2 perdas plausivelmente reais, nas duas de 4 G(30,0.7). A
>   coluna "SEL+X direto" é **uma ordem só**. Em ordens sorteadas, o direto varia mais de 5 vezes: na de 4 plantado com
>   cereja, de 3.0e7 a 1.7e8 [relato: revisor subagente, 8 permutações]. Na de 4 G(30,0.7) de controle, a perda é real: o
>   direto vai de 7.5e6 a 1.85e7, contra 3.7e8 por pedaços [relato: revisor subagente, 6 permutações].
> - **M244 (redação).** O "> 2e10" é piso, pelo `CAP`, e não valor. Ele não diz nada contra S + descida (9457280031 no
>   controle), que não foi medido nos adversários. Cada célula é um grafo e uma semente, e não houve curva de dose (2, 5 ou
>   10 arestas adversárias). Leia "quebra" como: "as 20 arestas adversárias tiram o ganho nestes 6 grafos".
> - **M246 (redação).** O direto fica mais fácil com o adversário em 6 G(30,0.7) e mais difícil nas plantadas. "Ele tira a
>   vantagem" vale para o método novo, não para os dois juntos.
> - **M248 (redação).** De novo o teste é ω(V), com W = V, e não o número de uma aresta. A nota da §86 já corrigiu isso. "Faixa
>   do B&B direto, ou acima" só se sustenta com folga em 6 G(30,0.7) com triângulos.

## 88. Corte que aceita até c vizinhos comuns, contra o adversário (acréscimo de 2026-11-27)

Ordem do dono em chat, 2026-11-27 ("Sim, testar"). É o "próximo teste" da §87. O revisor veio depois, na nota ao fim da seção.

**O que mudou.** `experimentos/aresta-pedacos-exato.js` ganhou `CORTE=c`: corta a ausência com até c vizinhos comuns no
complemento (c = 0 é o da §84). A exatidão não depende do critério, só os ramos. Ganhou também `ROTULOS=1`: cada pedaço na
ordem dos rótulos, para tirar o efeito de ordem da M247. Conferência: `CORTE=c ROTULOS=1 CONFERE=1` dá 500 de 500 para
c = 0, 1, 2, 4. Sem as opções, o pior grafo segue dando 9362938.

**Como se mediu.** Os 18 grafos de `c81/g3`, c = 0, 1, 2, `ROTULOS=1 SO_PEDACOS=1 CAP=2e10`, `timeout 2700` (segundos),
3 por vez → `c81/p88.txt`; resumo por `c81/r88.js`.

| grafo | c = 0 | c = 1 | c = 2 |
|---|---|---|---|
| 6 plantado(40,0.7,11) controle | 9325148 | 11962356 | 11962356 |
| 6 plantado cereja | 137097059 | 6906184 | 793317 |
| 6 plantado triângulo | 281938640 | 40278629 | 860031 |
| 6 G(40,0.7) controle | 149577 | 11354067 | 11354067 |
| 6 G(40,0.7) cereja | > 2e10 | 6389862 | 944120 |
| 6 G(40,0.7) triângulo | > 2e10 | 57105975 | 843425 |
| 4 plantado(50,0.7,13) controle | 507269223 | 72082778 | 72082778 |
| 4 plantado cereja | 65117693 | 13138752 | 2100214 |
| 4 plantado triângulo | 9829576 | 2118341 | 2118341 |
| 6 G(30,0.7) triângulo | 7144494471 | 72415579 | tempo |
| as outras 8 de G(30,0.7) | de 31867461 a 5756241931 | tempo | tempo |

("tempo" = passou de 2700 s sem acabar; a de 8 G(30,0.7) com triângulos morreu por tempo também com c = 0. ω igual ao da
§86/§87 em todos os que acabaram.)

**M249.** Nas famílias de peças de 40 e 50 vértices, c = 2 vê a junção mesmo com o adversário: 12 pedaços de no máximo 39
nas de 6 peças de 40, e o pior delas cai de mais de 2e10 (c = 0) para 72082778.

**M250.** Nas de peças G(30,0.7), c ≥ 1 não acaba em 2700 s em 17 de 18 rodadas. [hipotese] Nas peças pequenas, muitas
ausências de dentro têm ≤ 2 vizinhos comuns, o corte vira centenas de cortes e os ramos explodem (o tempo vai para a
enumeração, que não é consulta). Não medido o número de ramos ali.

**M251.** [juizo] Nenhum c serve a todas as famílias: c = 0 perde para o adversário, c ≥ 1 explode nas peças pequenas. O c
teria de depender do grafo (por exemplo, da densidade das peças). Não testado.

> **Nota (2026-11-27, revisor subagente Sonnet; nada bloqueante. A exatidão e todos os números da tabela se sustentam):**
> - **Conferido pelo revisor.** O critério c ≤ CORTE só muda os cortes, e a exatidão vale para qualquer conjunto de cortes.
>   Todas as células conferem com `p88.txt`, e 3 linhas foram repetidas rodando o script. Com `ROTULOS=1`, o pedaço único
>   custa o direto mais C(n,2) da partição [relato: revisor subagente, `scratchpad/rev88/`].
> - **Escopo.** De novo, o teste é ω(V), com W = V. O caso por aresta segue pendente (notas da §86 e da §87).
> - **M249 compara células de grafos diferentes (corrigir).** O 72082778 é o **controle** de 4 plantado(50,0.7,13), que
>   com c = 0 custava 507269223. O "mais de 2e10" vem dos dois de 6 G(40,0.7) adversários. Entre os adversários, o pior
>   com c = 2 é 2118341.
> - **"12 pedaços de no máximo 39" (corrigir).** São 6 pedaços de 39 e 6 vértices soltos [relato: revisor subagente,
>   `rev88/part.js`]. As peças de cada junção são **cópias idênticas** de um mesmo grafo base (`juncao`, l. 82 de
>   `corrida-final.js`). Então as famílias de G(30,0.7) vêm de um só grafo base, e isso limita a generalização.
> - **c ≥ 1 piora controles.** Com c = 2, o controle de 6 G(40,0.7) vai de 149577 para 11354067, 75.9 vezes mais
>   (`node -e`). O de 6 plantado vai 1.28 vezes para cima. O de 4 plantado cai para 0.1421 do que era.
> - **Contra o SEL+X direto (acréscimo pedido pelo revisor).** Nos 9 grafos com peças de 40 e 50, o c = 2 ganha em 8 e
>   perde em 1. Perde no controle de 4 plantado: 72082778 contra 13300349, razão 5.4196. Nos outros, a razão vai de 0.2159
>   a 0.0031. Nos dois de 6 G(40,0.7) adversários fica abaixo de 0.00005, porque o direto passa de 2e10 (é piso). As razões
>   são de `node -e`. O direto é uma ordem só, e ele varia mais de 5 vezes entre ordens (nota da §87).
> - **M250 tem sustentação (corrigir a redação).** No 4 G(30,0.7) de controle, 64.3% das ausências têm até 2 vizinhos
>   comuns. No 4 plantado são 8.7%. Com c = 2, o grafo de cortes vira um componente só, de 117 a 233 vértices [relato:
>   revisor subagente, `rev88/part.js` e `rev88/mis.js`]. O número de ramos ali não foi contado, porque a enumeração não
>   acabou em 40 s. "O tempo vai para a enumeração" segue sem medida.
> - **M251 (corrigir).**
>   - "c = 0 perde para o adversário" vale só em parte: perde nos dois de 6 G(40,0.7) e no de 8 G(30,0.7) com triângulos.
>   - "Depender da densidade" não tem medida. O sinal que a medida apoia, como [hipotese], é a fração de ausências com
>     até c vizinhos comuns, e o tamanho do grafo de cortes.
>   - O efeito de c não vai sempre no mesmo sentido. No 6 G(30,0.7) com triângulos, c = 1 dá 72415579, contra 7144494471
>     com c = 0.
> - **Redação.**
>   - A coluna c = 0 usa `ROTULOS`, e por isso difere da coluna "por pedaços" da §87.
>   - O `r88.js` quebra no fim. As células "tempo" foram montadas à mão a partir das linhas `MORREU` de `p88.txt`.

## 89. Etapa 4 por aresta: ω pelo número de cada aresta (acréscimo de 2026-11-30)

Pedido do dono em chat, 2026-11-30 ("Etapa 4 por aresta"). As notas dos revisores das §86, §87 e §88 dizem que aqueles
testes eram de ω(V), com W = V, e que o caso por aresta ficou pendente. Esta seção faz esse caso.

**O método.** Pela identidade da aresta (`aresta-pascal-vizinhanca` §1), os cliques que contêm uv são {u, v} ∪ K, com K
clique de G[W], W = N(u) ∩ N(v). Então ω(G) = 2 + max sobre as arestas de ω(G[W]). O script novo é
`experimentos/aresta-por-aresta.js`.
- **Escopo `ordem`:** ordem de degenerescência; na aresta ab com a antes de b, W = vizinhos comuns depois de b. Cada clique
  aparece uma vez só, na aresta dos seus dois primeiros vértices.
- **Escopo `todas`:** W = N(u) ∩ N(v) inteiro, o número da aresta ao pé da letra.
- **ω(W) por `pedacos`** (`porPedacos` da §86, com o corte da §84, c = 0) ou **`direto`** (o mesmo SEL+X em G[W]).
- As arestas vão em ordem de |W| decrescente. Quando |W| + 2 ≤ melhor, as seguintes não ganham, e o laço para. Cada ω(W)
  recebe lb = melhor − 2.
- **Régua da §74.** A leitura do grafo inteiro conta uma vez, C(n, 2). Cada ω(W) conta as suas leituras, como na §86: a
  partição relê os pares de W, e o B&B relê adj na preparação. Isso conta a mais, contra o método.

**Mudanças em scripts antigos.** `literatura-consultas.js` ganhou lb opcional em STD e SEL+X, com padrão 0, e
`aresta-pedacos-exato.js` ganhou lb opcional e `module.exports`. Sem lb, nada muda:
- `CONFERE=1 node literatura-consultas.js` dá "117 de 117";
- `CONFERE=1 node aresta-pedacos-exato.js` dá "500 de 500 (com cortes entre pedacos em 449)";
- `G(100,0.75)` inteiro por pedaços dá 799807, o mesmo de `p85-70.txt`.

**Conferência.** `CONFERE=1 node aresta-por-aresta.js` dá "pedacos/todas 600 de 600, pedacos/ordem 600 de 600,
direto/todas 600 de 600, direto/ordem 600 de 600" contra força bruta (n de 1 a 14). Dá o mesmo com `CORTE=2` e com `MET=STD`.
O controle quebrado `MUTANTE=1` (o escopo `ordem` pula um vizinho) cai para "pedacos/ordem 300 de 600" e "direto/ordem 300
de 600".

**Como se mediu.** Os 70 da §79 (`c81/g2`) e os 12 adversários da §87 (`c81/g3`). O comando foi `sh c89/rodar.sh <modo>
ordem <saída>`, com `CAP=CAPT=2e10`, `timeout 2700` (segundos) e 10 processos. **A medida principal é do escopo `ordem`**, cujo
W é menor, o que favorece o método. O escopo `todas` (o número da aresta ao pé da letra) ficou de fora da rodada:
- no pior grafo da §86 ele não acabou em 600 s (`c89/teste-todas-600s.txt`, vazio, o que não separa lentidão de falha);
- em dois grafos baratos (`c89/todas-2grafos.txt`), por pedaços custa 14024905 em G(70,0.7) e 28147296 na junção de
  9 Grötzsch (sementes 1 e 5), contra 1499264 e 5692960 no escopo `ordem` (9.4 e 4.9 vezes, pelo revisor).

As saídas estão em `experimentos/c89/`:
- `p89-ped.txt` e `p89-dir.txt`;
- a junção com W = V por pedaços (§86, §87) e com SEL+X direto (§82, §87), em `j89.txt` (`node juntar.js`);
- as contagens em `r89.txt` (`node resumo89.js`);
- as linhas de referência copiadas de `c81`: `p85-70.txt`, `p85-6.txt`, `p87-ped.txt`, `p87-dir.txt` e `lit.txt`.

### 89a. O corte, no W de cada aresta, vê o que não vê em W = V?

`node aresta-por-aresta.js local <json>` usa 100 arestas sorteadas (`rng(17)`), cada uma com W inteiro. Ele compara a
partição da §84 em W com a de W = V, sem B&B. As saídas são `c89/local-g2.txt`, `c89/local-g3.txt` e `c89/rl-g2.txt`. A
medida é a fração fora do maior pedaço: na aresta, a razão das médias (fora médio ÷ |W| médio, e não a média das razões);
no grafo, (n − maior) / n. O W do diagnóstico é o inteiro (escopo `todas`), e não o W do escopo `ordem` medido na 89b.

| grafo (c = 0) | W = V | média nas arestas | arestas que partem |
|---|---|---|---|
| 6 plantado(40,0.7,11), controle | 0.833 | 0.813 | 100 |
| 6 plantado, cereja | 0.000 | 0.105 | 84 |
| 6 plantado, triângulo | 0.000 | 0.046 | 76 |
| 6 G(40,0.7), cereja | 0.000 | 0.078 | 81 |
| 4 plantado(50,0.7,13), cereja | 0.000 | 0.040 | 28 |
| 8 G(30,0.7), cereja | 0.271 | 0.356 | 100 |
| junção de 3 H_4 (dos 70) | 0.000 | 0.272 | 87 |

**M252.** Pela fração fora do maior pedaço, que é o que o diagnóstico mede, nos 70 a aresta vê quase o mesmo que o grafo
inteiro. Fora a junção de 3 H_4, a diferença entre as duas frações é no máximo 0.091, e a da aresta é maior em 31 dos 70
(`node -e` sobre `rl-g2.txt`). A junção de 3 H_4 é a única exceção: 0 no grafo e 0.272 nas arestas. Ali a visão extra não
paga: por aresta com pedaços custa 13204218, contra 4491207 de W = V, 2.9400 vezes (`j89.txt`).

**M253.** Com o adversário e c = 0, a aresta vê um pouco mais que o grafo: de 0.036 a 0.356, contra 0 a 0.271. Mas fica
longe dos controles, que vão de 0.563 a 0.814. Com c = 2, as duas visões dão quase o mesmo em todos os 18 grafos, com ou sem
adversário (`local-g3.txt`).

### 89b. Quanto custa achar ω pelas arestas

Escopo `ordem`, SEL+X, consultas (`j89.txt`). "tempo" = passou de 2700 s; "> 2e10" = passou do `CAPT`. As células da coluna
SEL+X que vêm de `lit.txt` (§82) usaram `CAP=1.3e11`, e o `j89.txt` as escreve como "> 2e10".

| grafo | ω | por aresta + pedaços | por aresta + direto | W = V por pedaços | SEL+X direto |
|---|---|---|---|---|---|
| junção pura de 10 Grötzsch (sem arestas tiradas) | 20 | 6051660 | 1191919230 | 9595 | 582168421 |
| 12 Grötzsch (esta e as seguintes: sem 20 arestas) | 24 | 15350990 | 17294224408 | 18964 | 14286191450 |
| 15 Grötzsch | 30 | tempo | > 2e10 | 21680 | > 1.3e11 |
| 6 plantado(40,0.7,11) | 69 | 308388922 | 4130139115 | 9362938 | 82283385 |
| 4 plantado(50,0.7,13) | 50 | 534671999 | 860796758 | 504637350 | 13300349 |
| 6 G(40,0.7) | 60 | 775993483 | > 2e10 | 151094 | > 1.3e11 |
| 6 G(30,0.7) | 54 | 3592055306 | 3815699278 | 204011114 | 4665526211 |
| 8 G(30,0.7) | 72 | tempo | > 2e10 | 36232219 | 127835305353 |
| G(100,0.85) | 24 | 486521024 | 22261683 | 1295175 | 1353039 |
| 6 plantado, cereja | 71 | > 2e10 | 3137279524 | 446952229 | 137068379 |
| 6 G(40,0.7), cereja | – | > 2e10 | > 2e10 | > 2e10 | > 2e10 |

ω igual ao de referência em todo grafo e método que terminou (`j89.txt`: "omega diverge em 0").

**M254.** Nos 65 dos 70 em que os dois terminaram, por aresta com pedaços fica acima do ω por pedaços em W = V em todos:
a razão vai de 1.060 (junção de 4 plantado(50,0.7,13)) a 5136, com mediana 630.7 (`r89.txt`). É medida sobre estes grafos
fixos, não regra. Em 5 dos 70 ele não acaba em 2700 s (15 e 16
Grötzsch, 4, 7 e 8 G(30,0.7)), e W = V acaba em todos. O maior valor medido é 3592055306, contra 504637350 de W = V.

**M255.** Contra o SEL+X direto, por aresta com pedaços fica abaixo em 43 dos 64 em que os dois terminaram, com razão
mediana 0.07166. Ele acaba na junção de 6 G(40,0.7), em que o SEL+X passa de 1.3e11. Esse ganho vem da partição, que W = V
também tem (M254), e não da aresta: por aresta com direto fica **acima** do SEL+X em 56 dos 60, com mediana 4.210, e não
acaba em 10 dos 70. Fica abaixo em 4 (razão mínima 0.7654). O "56 dos 60" depende da régua: ver a nota do revisor.

**M256.** Com o adversário fica pior. Por aresta com pedaços passa de 2e10 em 10 dos 12. Nos 2 que acabam, custa de 63.00
a 84.16 vezes W = V. Por aresta com direto acaba em 8 dos 12, sempre acima do SEL+X (de 3.755 a 80.42 vezes).

**M257.** [juizo, com a medida ao lado] Onde vai o custo: a poda |W| + 2 ≤ melhor deixa passar muitas arestas. A fração
de arestas avaliadas vai de 0.288 a 0.727, com mediana 0.649, nos 67 que terminaram: 65 dos 70 e 2 dos 12 adversários
(`node -e` sobre `p89-ped.txt`). Cada uma
refaz a partição e a preparação do B&B em W. Olhar pela aresta repete, milhares de vezes, a decomposição que W = V faz uma
vez só. Nos 5 que estouram o tempo, o relógio vai para a partição e a enumeração dos ramos, que não são consultas. Não
medido: nos de 15 e 16 Grötzsch, W = V custa só 21680 e 25517 consultas.

**M258.** [juizo] Resposta da etapa 4, no caso por aresta:
- **Ver.** O número da aresta, lido pelo mesmo corte, vê a junção na mesma medida que o grafo inteiro (M252). Com o adversário
  ele vê um pouco mais, mas não o bastante para separar as peças (M253). A pergunta "o número da aresta vê a junção?" tem a
  mesma resposta para a aresta e para W = V: depende do corte, e não da escala.
- **Custar.** Contra W = V por pedaços, achar ω pelas arestas custa mais em 65 de 65 comparáveis (M254). Contra o SEL+X
  direto há ganho, mas ele vem da partição (M255). Nestes 82 grafos não há caso em que a **escala** da aresta pague, nem
  a exceção da junção de 3 H_4.

Limites:
- só o escopo `ordem` foi medido nos 82; `todas` só em 2 grafos baratos, e 1 em 600 s sem saída;
- uma ordem só, a de degenerescência (o revisor testou outras duas em 2 grafos: muda no máximo 1.5 vez; nota abaixo);
- o lb não entra dentro dos pedaços, só no corte dos ramos e no B&B direto;
- os mesmos 82 grafos fixos, com peças idênticas em cada junção (nota da §88);
- "tempo" e "> 2e10" são pisos, não valores;
- a exceção da junção de 3 H_4 (M252) foi medida só em custo, e não explicada.

Próximo passo [juizo]: a linha "número por aresta" fica sem pergunta aberta nesta forma. O que a §84–§89 mostra é que o
ganho mora no **critério de corte** (c = 0 ou c = 2, §88), em qualquer escala. A pergunta que sobra é a da M251: um corte
que dependa do grafo.

> **Nota (2026-11-30, revisor subagente Sonnet; APROVA COM CORREÇÕES, já aplicadas acima. A exatidão e os números se
> sustentam):**
> - **Conferido pelo revisor.** Os CONFERE originais e um teste próprio, com Bron–Kerbosch independente: 400 grafos de
>   n = 12 a 29, metade junções com cerejas [relato: revisor]. Deram 0 erros em 1600 conferências dos 4 jeitos e em 2400 do lb (porPedacos,
>   SEL+X e STD com lb em {0, ω−3, ω−1, ω, ω+1, ω+3} devolvem max(ω, lb)). Os controles negativos `lb = melhor − 1` e
>   |W| crescente dão 1598 e 996 erros [relato: revisor]. `juntar.js` e `resumo89.js` reproduzem `j89.txt` e `r89.txt`; duas linhas de `p89`,
>   nos dois modos, e a `local` de G(70,0.7) se repetem [relato: revisor subagente, `scratchpad/rev89/t1.js`]. O coordenador
>   repetiu a medida de `todas` em 2 grafos (`c89/todas-2grafos.txt`).
> - **A régua conta a mais contra o método por aresta, e isso pesa nos sorteados.** Cada W relê adj na preparação do B&B. Só a
>   preparação, no modo por aresta com direto [relato: revisor], é 1252318 de 1261462 em G(70,0.7), 20760439 de 22261683 em G(100,0.85),
>   35047430 de 224550827 na junção de 9 Grötzsch e 778697000 de 860796758 na de 4 plantado(50,0.7,13) [relato: revisor]. Sem ela, o
>   direto por aresta em G(70,0.7) fica em 0.17 vezes a busca do SEL+X direto [relato: revisor]; nos outros três segue acima (3.8, 1.2 e
>   6.5 vezes) [relato: revisor subagente, `rev89/prep.js`]. Então o "56 dos 60" da M255 depende da recontagem, sobretudo
>   nos sorteados. Nas junções de Grötzsch a busca domina, e a conclusão fica. Do outro lado, ficam fora da conta e
>   favorecem o método: o O(m³) do teste de vizinho comum e a enumeração dos ramos (937907 ramos na junção de 9 Grötzsch, sementes 1 e 5: `c89/p89-ped.txt`).
> - **Ordem.** Ordem inversa e uma sorteada, em G(70,0.7) e na junção de 9 Grötzsch (sementes 1 e 5): por pedaços, de 1.50M
>   a 1.66M e de 3.79M a 6.14M; direto, de 1.12M a 1.29M e de 172.5M a 229.3M [relato: revisor]. Muda no máximo 1.5 vez, e o quadro fica [relato:
>   revisor subagente, `rev89/cp`, 2 grafos].
> - **Redação corrigida:** o ponto de comparação de M254 e M258 (W = V, não SEL+X); "nunca" virou medida em 65 grafos;
>   o escopo `todas`; a M252 diz que mede só a fração fora do maior pedaço, com W inteiro e razão das médias; a junção pura
>   na tabela; os 67 da M257.
> - **Precedência provável** [de memória, NÃO LIDO]: decompor pela vizinhança em ordem de degenerescência,
>   ω = 1 + max ω(G[N⁺(v)]) (Chiba–Nishizeki 1985; Eppstein–Löffler–Strash 2010; Pattabiraman e outros 2013;
>   Walteros–Buchanan 2020); a versão por aresta e a listagem de k-cliques por aresta em DAG (Danisch–Balalau–Sozio 2018);
>   poda por truss (Cohen) e por core (PMC, Rossi e outros 2015). O laço por aresta da §89 não é peça nova.

## 90. Corte que depende do grafo (acréscimo de 2026-11-30)

Pedido do dono em chat, 2026-11-30 ("Sim, testar corte"). É a pergunta da M251: um c que dependa do grafo. O revisor
veio depois, na nota ao fim da seção.

**O que mudou.** `experimentos/aresta-pedacos-exato.js` ganhou `CORTE=auto`. Para cada c candidato (padrão 0, 1, 2) ele
faz a partição e calcula o modelo de bits líquidos da §84: vértices fora do maior pedaço, menos Σ log2(ramos) das
componentes do grafo de cortes. Os ramos (conjuntos independentes maximais) são contados até 2^20 em componentes de até
40 vértices; acima disso entra a cota de Moon–Moser, 3^(k/3). A estimativa usa só a matriz de ausências já lida e não
gasta consulta. Duas regras:
- **v1:** o c de mais bits; no empate, o menor c.
- **v2** (`RAMOS_MAX=30`): descarta o c cujo log2(ramos) estimado passa de 30. Entre os que sobram, fica o de mais bits.
  Se nenhum sobra, fica o de menos ramos.

A exatidão não depende da escolha: a §88 já mostrou que ela vale para qualquer conjunto de cortes. Conferência:
`CONFERE=1` dá 500 de 500 com c = 0, 1, 2 e 4, com a v1 e com a v2. `SO_ESTIMA=1` imprime a forma da partição de cada c
(linhas `FORMA`) e sai sem B&B, nem o direto (antes da nota do revisor, o direto rodava se faltasse `SO_PEDACOS=1`).

**Como se mediu.**
- **Grafos:** os 70 de `c81/g2` e os 18 de `c81/g3`.
- **Opções e comando:** `ROTULOS=1 SO_PEDACOS=1 CAP=2e10`, `timeout 2700` (segundos), por `c90/rodar.sh`.
- **O que se rodou agora:** nos 70, c = 0, 1, 2, a v1 e a v2. Nos 18, a v1 e a v2; os c = 0, 1, 2 vêm de `p88.txt` (§88,
  mesmas opções).
- **Junção:** `c90/juntar.js` → `c90/j90.txt`. As contagens contra cada c fixo saem de `c90/comparar.js`.
- **Forma da partição:** `SO_ESTIMA=1` → `c90/forma90.txt`. A simulação da regra para vários tetos sai de `c90/regra.js`.
- **Ponto de comparação:** o melhor c fixo de cada grafo, escolhido depois de ver o custo, isto é, um oráculo.
- **Exatidão:** a prova é o `CONFERE` (força bruta) e o teste do revisor (nota abaixo). Nos 88, o que se mediu é
  concordância: ω igual entre todos os jeitos que acabaram (`juntar.js`: "omega diverge em 0"). Não é ω contra o direto, que
  não foi rodado (`SO_PEDACOS=1`).

| | v1 (só bits) | v2 (teto de ramos) |
|---|---|---|
| acaba, nos 70 | 67 | 70 |
| acaba, nos 18 | 10 | 17 (a que falta não acaba com nenhum c) |
| custo igual ao do melhor c fixo, nos 70 | 65 | 68 |
| custo igual ao do melhor c fixo, nos 17 em que algum c acaba | 10 | 16 |
| maior razão sobre o melhor c fixo | não acaba (4 G(30,0.7)) | 98.6596 (6 G(30,0.7) com triângulos) |

**M259.** A v1 acerta onde as peças são de 40 e 50 vértices e erra nas de G(30,0.7). Nas 9 famílias de peças de 40 e 50
dos 18, o custo dela é igual ao do melhor c fixo em todas. Ela escolhe c = 0 nos controles de 6 peças, c = 1 no de 4
plantado(50,0.7,13) e c = 1 ou 2 nos adversários. Um exemplo: na de 6 G(40,0.7) com cerejas, ela custa 944120, contra mais de 2e10 com c = 0. Nas de G(30,0.7), ela escolhe
c = 1 e morre por tempo em 3 dos 70 e em 8 dos 18. Com c = 0, acabavam as 3 dos 70 e 7 das 8 dos 18.

**M260.** Em consultas, a estimativa é de graça. Em tempo, ela é pequena: as 88 estimativas, em série e cada uma com uma
partida do node, levaram 16 s (node v26.7.0, 12 núcleos, `SO_ESTIMA=1 SO_PEDACOS=1`, laço repetido depois da nota do
revisor). A de 8 G(30,0.7), por exemplo, levou 127 ms.
O erro é do modelo: na de 4 G(30,0.7), c = 1 tem 55.7 bits contra 45.1 de c = 0, mas com 2^37.3 ramos estimados
(`forma90.txt`). O modelo da §84 cobra os ramos em escala log, com o mesmo peso de um vértice a menos no maior pedaço.
Os ramos custam enumeração, e isso o modelo não vê.

**M261.** Com o teto, a v2 acaba nos 70 e em 17 dos 18. Ela fica no custo do melhor c fixo em 68 de 70 e em 16 de 17.
Ela perde em três grafos:
- **6 G(30,0.7) com triângulos:** 98.6596 vezes. O melhor era c = 1, com log2(ramos) estimado de 37.0, que o teto
  descartou.
- **4 G(40,0.7):** 2.1802 vezes, a mesma perda da v1.
- **Junção pura de 10 Grötzsch:** 1.0116 vez.

O pior caso nos 70 é 370589325, igual ao do oráculo e abaixo do pior de c = 0, que é 507269223. Nos 18, a de 8
G(30,0.7) com triângulos não acaba com nenhum c. A v2 escolhe c = 0 e passa de 2e10; na §88, c = 0 morreu por tempo.

**M262.** Contra cada c fixo, grafo a grafo, nos 88 (`comparar.js`). "tempo" e "> 2e10" contam como infinito, e dois
infinitos contam como empate. Os dois são pisos de régua diferente (2700 s e consultas). O único empate entre infinitos que
mistura os dois é a de 8 G(30,0.7) com triângulos: nela a v2 não ficou nem melhor nem pior.

| v2 contra | custa menos | igual | custa mais |
|---|---|---|---|
| c = 0 | 30 | 57 | 1 |
| c = 1 | 24 | 63 | 1 |
| c = 2 | 62 | 25 | 1 |
| v1 | 10 | 77 | 1 |

**M263.** [juizo] O teto 30 foi escolhido depois de ver estes mesmos dados. A simulação, a mesma conta que hoje está em
`regra.js`, veio antes da rodada da v2 e acertou o resultado medido. Então a M261 é medida **dentro da amostra**, e não
previsão. A janela que se viu (`regra.js`; L = 31, 33 e 34 não foram simulados):
- **L = 30 e L = 32** dão o mesmo resultado.
- **L = 35** deixa 3 dos 18 sem acabar.
- **L = 25** perde 8.9462 vezes na de 8 G(15,0.6).

O log2(ramos) estimado não separa as rodadas que acabam das que morrem; é só um indício. Das 228 rodadas de c fixo que
acabaram, 17 tinham mais de 30, até 37. Das 34 que morreram por tempo, só 1 tinha até 30: a de 8 G(30,0.7) com
triângulos, que não acaba com nenhum c. [hipotese] A sobreposição vem da poda (`teto ≤ melhor`), que corta ramos que a estimativa
conta.

> **Nota (2026-12-01):** nas 17 rodadas de que esta M263 fala, a [hipotese] e a da M264 não se sustentam. Os ramos foram
> todos visitados, o valor exato fica abaixo de 30 em todas, e o que passou dele foi a cota de Moon–Moser da estimativa
> (§91, M268).

**M264.** [juizo] Resposta à M251, nestes 88: um c escolhido pelo grafo funciona, desde que a regra cobre os ramos. A v2
fica com o pior caso do melhor c fixo nos 70 e não morre onde algum c acaba. Sobre as três perdas da M261:
- **6 G(30,0.7) com triângulos.** [hipotese] O melhor c tem muitos ramos estimados e a poda os mata. Uma estimativa de
  ramos que conte a poda fecharia essa perda. Também fecharia uma corrida entre o c da v2 e o candidato descartado de mais
  bits; ali, c = 0 contra c = 1. A corrida custaria no máximo 2 vezes o mais barato dos dois, e não do melhor dos três
  (conta, não medida).
- **4 G(40,0.7) e junção pura de 10 Grötzsch.** Têm poucos ramos estimados (log2 até 18.7 e até 10.0, `j90.txt`). A causa
  não foi investigada; ali o erro é dos bits, não dos ramos.

Limites:
- o teto foi ajustado nos mesmos 88 grafos (M263); fora deles não foi testado;
- os mesmos grafos fixos, com peças idênticas em cada junção (nota da §88);
- o teste é ω(V), com W = V, e não por aresta (a §89 mostrou que a escala não muda a conclusão do corte);
- "tempo" e "> 2e10" são pisos, não valores. As rodadas desta seção correram com até 10 processos ao mesmo tempo, e as da
  §88 com 3, então o tempo de parede não é comparável entre elas;
- a régua conta consultas e não conta a enumeração dos ramos nem a estimativa (M260).

> **Nota (2026-11-30, revisor subagente Sonnet; APROVA COM CORREÇÕES, já aplicadas acima. A exatidão e os números se
> sustentam):**
> - **Conferido pelo revisor.** `CONFERE=1` com a v2 dá 500 de 500. O teste próprio dele, com força bruta independente,
>   deu 400 de 400 com c = 0, 1, 2, 4, v1, v2 e v2 com teto 3 [relato: revisor subagente, `scratchpad/rev90/ex.js`].
>   `juntar.js`, `comparar.js` e `regra.js` reproduzem todos os números da seção. Duas linhas de Grötzsch foram repetidas
>   com os cinco jeitos. O código faz o que a v2 diz, e as linhas de `p90-auto-*` são v1, porque não têm "/r". O "c = 0
>   morreu por tempo na §88" confere com a linha `CORTE 0 | MORREU` de `p88.txt`.
> - **Estimativa (corrigido).** O revisor não reproduziu o tempo da M260: passou de 100 s na de 8 G(30,0.7) [relato:
>   revisor]. O coordenador refez a conta. Com `SO_PEDACOS=1`, a mesma estimativa leva 146 ms, e sem a opção morre aos
>   30 s de `timeout`, porque o B&B direto roda antes. O revisor rodou sem a opção. `SO_ESTIMA=1` agora pula o direto
>   sozinho, e a M260 cita o laço refeito.
> - **M264 (corrigido).** Na perda de 98.6596, o c da v2 já é 0. Então "corrida entre c = 0 e o c da v2" era c = 0
>   contra c = 0 e não consertava nada. A corrida certa é contra o candidato descartado. A explicação pelos ramos vale só
>   para 1 das 3 perdas; as outras duas têm poucos ramos.
> - **Redação corrigida.** "Janela estreita" virou "janela que se viu", com os L não simulados. Na M262, o empate entre
>   "tempo" e "> 2e10". Na exatidão, o que é prova (`CONFERE`) e o que é concordância entre os jeitos.
> - **Fora da amostra.** O revisor gerou 24 junções novas, sem peças G(30,0.7), metade com peças iguais e metade com
>   peças distintas [relato: revisor subagente, `rev90/gen.js`, `rev90/novos.txt`, `CAP=2e9`, `timeout 100`]. A v2
>   escolheu c = 0 nas 24, e c = 0 foi o melhor nas 24 [relato: revisor]. Isso mostra só que a v2 não atrapalha onde
>   c = 0 basta. Nenhum desses grafos tinha melhor c = 1 ou 2, então o teste não discrimina, e a M263 segue **sem teste
>   fora da amostra**.
> - **Precedência** [de memória, NÃO LIDO]:
>   - Escolher o parâmetro de uma decomposição pela estimativa do tamanho da árvore é ideia conhecida (estimador de
>     Knuth, 1975, usado em B&B e SAT).
>   - A cota 3^(k/3) é de Moon–Moser (1965).
>   - O revisor não sabe de trabalho que escolha c por bits menos log2(ramos), e não pesquisou. Não se afirma ausência.

## 91. O corte automático fora da amostra (acréscimo de 2026-12-01)

Pedido do dono em chat, 2026-12-01 ("Sim, testar"). A §90 deixou a v2 (`RAMOS_MAX=30`) sem teste fora da amostra; o teste
do revisor daquela seção não discriminava, porque nos 24 grafos dele o melhor c era 0. Aqui o teto fica congelado em 30
e nada se reajusta.

**Como se mediu.**
- **Grafos:** 48 novos, nenhum dos 88 da §90. São 16 configurações de junção, cada uma em controle, cereja e triângulo
  (adversário da §87), geradas por `corrida-final.js` com `DUMP`. A lista e o critério estão no cabeçalho de
  `c91/rodar.sh`: 12 configurações das famílias em que o melhor c fixo da §90 foi 1 ou 2 (peças de 40 a 60 vértices,
  G(n,0.5..0.7) e plantadas, com parâmetros novos) e 4 de peças pequenas e densas (G(15,0.6), G(25,0.65), G(25,0.7),
  G(30,0.7)), onde c ≥ 1 explodiu na §90.
- **Antes das rodadas:** a lista ficou no cabeçalho e a escolha da v2 em cada grafo ficou em `c91/forma91.txt`
  (`SO_ESTIMA=1`): c = 0 em 8, c = 1 em 27, c = 2 em 13. O autocommit grava tudo no fim do turno, então a ordem não tem
  prova no Git; tem só a hora dos arquivos (`stat`): `rodar.sh` criado às 00:09:23, `forma91.txt` escrito de 00:09:23
  a 00:09:35, e os `p91-c*.txt` da primeira leva criados às 00:09:42.
- **Opções:** as da §90 (`ROTULOS=1 SO_PEDACOS=1 CAP=2e10`), com `timeout 1200` em vez de 2700.
- **O que se rodou:** c = 0, 1, 2 fixos nos 48 e a v2 direto nos 48. A primeira leva rodou com 12 processos ao mesmo
  tempo e caiu no meio de c = 2. Os 23 grafos que faltavam em c = 2 rodaram depois (`p91-c2-resto.txt`, 8 processos), e
  a v2 direto também com 8 (`p91-v2.txt`).
  Cinco rodadas que morreram por tempo na primeira leva foram repetidas com `timeout 2700`, 5 processos
  (`p91-repete-c0.txt`, `p91-repete-c1.txt`). A M266 diz por quê.
- **Junção:** `c91/juntar.js` → `c91/j91.txt`. O custo de uma regra é o do c fixo que ela escolhe. A v1 é simulada a
  partir das linhas `FORMA`. A v2 rodada direto custou o mesmo que o c fixo escolhido em 48 de 48. ω é igual entre todos
  os jeitos que acabaram ("omega diverge em 0").

O teste discrimina: o melhor c fixo é 0 em 6 grafos, 1 em 30 e 2 em 12 (`j91.txt`).

| | v1 (só bits) | v2 (teto 30) |
|---|---|---|
| acaba, nos 48 | 47 | 48 |
| custo igual ao do melhor c fixo | 45 | 45 |
| maior razão sobre o melhor c fixo | não acaba (5 G(30,0.7) com triângulos) | 14.5446 (5 G(30,0.7) com cerejas) |
| pior caso nos 48 | não acaba | 918594341, igual ao do melhor c fixo por grafo |

Cada c fixo deixa algum grafo sem acabar: c = 0 passa de 2e10 nas duas de 4 G(55,0.7) com adversário, c = 1 morre por
tempo na de 5 G(30,0.7) com triângulos, também na repetição com 5 processos e 2700 s, e c = 2 morre nas peças
pequenas.

**M265.** Fora da amostra, a v2 acaba nos 48 e fica no custo do melhor c fixo em 45. O pior caso dela é o do oráculo.
Contra cada c fixo, grafo a grafo (custa menos / igual / custa mais; "tempo" e "> 2e10" contam como infinito):

| v2 contra | custa menos | igual | custa mais |
|---|---|---|---|
| c = 0 | 40 | 8 | 0 |
| c = 1 | 14 | 31 | 3 |
| c = 2 | 13 | 35 | 0 |
| v1 | 1 | 46 | 1 |

As três perdas:
- **5 G(30,0.7) com cerejas:** 14.5446 vezes. A v2 descartou c = 1 (log2 ramos estimado 33.2) e ficou com c = 0,
  332715061 consultas; c = 1 custa 22875548.
- **4 G(45,0.6) com cerejas:** 2.7363 vezes. A v2 e a v1 escolhem c = 2 (125.8 bits) contra c = 1 (84.0 bits), e c = 1
  custa menos. Poucos ramos dos dois lados (log2 até 9.2): o erro é dos bits, como em duas das perdas da §90.
- **5 G(30,0.7), controle:** 1.2101 vez. O teto descartou c = 1 (log2 ramos estimado 38.0), mas sem teto os bits também
  escolhem c = 0 (102.5 contra 85.0), e a v1 perde o mesmo.

A v1 perde nos mesmos grafos de 4 G(45,0.6) e de 5 G(30,0.7) controle (ali ela escolhe c = 0 pelos bits). Ela morre
na de 5 G(30,0.7) com triângulos, onde escolhe c = 1. Ali o teto salvou a v2, que fica com c = 0 e 918594341 (mas veja a
M269).

**M266.** Na primeira leva, c = 1 morreu por tempo na junção pura de 10 G(15,0.6). A v2 escolhe c = 1 ali (log2 ramos
27.7, abaixo do teto). Rodada direto, com 8 processos, acabou: 84783 consultas em 732465 ms, contra 212401 de c = 0. A
repetição de c = 1, com 5 processos e 2700 s, deu as mesmas 84783 em 1025735 ms. Os dois tempos ficam abaixo dos 1200 s
em que a primeira leva, com 12 processos, a matou. Isso é consistente com o "tempo" ter vindo da carga da máquina, mas não
há rodada isolada que o separe. Sem a repetição, a v2 teria contado como "não acaba" ali.

Repetiram-se todas as rodadas de c = 0 e c = 1 que morreram por tempo na primeira leva, cinco ao todo. Duas mudaram:
essa e c = 1 na de 5 G(30,0.7) com cerejas, que acabou em 22875548 e virou a maior perda da v2. As outras três ficaram
sem valor: c = 0 passou de 2e10 nas duas de G(55,0.7), e c = 1 morreu de novo na de G(30,0.7) com triângulos. As rodadas
de c = 2 que morreram não se repetiram. Todas têm log2 ramos estimado de 45 ou mais (`forma91.txt`), mas essa estimativa
usa a cota que a M268 mostra inflada. No c = 2 da de cerejas, um componente de 141 vértices tem mais de 2^20 maximais
[relato: revisor subagente, `scratchpad/rev91/med.js`]. Isso é compatível com a morte, e não a prova.

**M267.** A régua de consultas e o relógio discordam justamente onde a v2 erra ou acerta por pouco:
- **10 G(15,0.6):** c = 1 custa 84783 consultas e levou 732465 ms (rodada da v2, 8 processos); c = 0 custa 212401 e
  levou 12070 ms (primeira leva, 12 processos). Em consultas a v2 acerta. Em tempo, c = 0 é mais rápido, e c = 1 ainda
  rodava com menos carga.
- **5 G(30,0.7) com cerejas:** c = 1 custa 22875548 consultas e levou 865360 ms (repetição, 5 processos); c = 0 custa
  332715061 e levou 41736 ms (primeira leva). Em consultas a v2 perde 14.5446 vezes. Em tempo, ela ganha.

Nos dois casos, c = 1 enumera muitos ramos: 223354880 (2^27.7) no primeiro e 28800 no segundo. A régua não conta a
enumeração (limite da §90). As cargas são diferentes, então os tempos dão a direção, não a razão.

**M268.** A estimativa de ramos erra por cima, e não é a poda. O código conta os ramos visitados e os possíveis
(`ramos X de Y`). Os possíveis são o produto dos maximais de cada componente do grafo de cortes, contados de fato. Os
visitados só contam o ramo que chega ao fim, porque a poda `teto ≤ melhor` volta antes. Então X = Y quer dizer que a poda
não matou ramo nenhum.
- **5 G(30,0.7) com cerejas (esta seção):** estimativa 2^33.2; possíveis 28800 = 2^14.8, todos visitados.
- **5 G(30,0.7), controle (esta seção):** estimativa 2^38.0; possíveis 15984000 = 2^23.9, todos visitados.
- **As 17 rodadas da M263** que acabaram com estimativa acima de 30 (`c91/ramos-visitados.js`, sobre `forma90.txt`,
  `p90-c*-g2.txt` e `p88.txt`): todos os ramos visitados nas 17, com log2 dos possíveis de 15.6 a 24.0. Entre elas está
  a perda de 98.6596 da §90 (6 G(30,0.7) com triângulos, c = 1), com estimativa 2^37.0 e possíveis 5660928 = 2^22.4.

A estimativa só passa do valor exato quando usa a cota de Moon–Moser, 3^(k/3). A cota entra se o componente tem mais de
40 vértices ou se a contagem chega a 2^20 (`log2Maximais`). Na de cerejas nenhum componente chega a 2^20 maximais (o
produto é 28800), então foi o tamanho. O revisor mediu um componente de 58 vértices, com 4800 maximais contra 2^30.6 da
cota [relato: revisor subagente, `rev91/med.js`]. Nas 17 rodadas da M263, o valor exato fica abaixo de 30 em todas.
Então a sobreposição que a M263 viu (rodadas com mais de 30 que acabam) é, nelas, inteira da cota. A [hipotese] da M263 e
a da M264 (a poda mata ramos que a estimativa conta) não se sustentam nessas rodadas. A poda de ramos existe em outras,
por exemplo `ramos 543 de 810` em `p88.txt`.

**M269.** [juizo] Resposta ao teste: fora da amostra, a v2 se sustenta no que a §90 mostrou dentro dela. Acaba em todos,
tem o pior caso do oráculo e acerta 45 de 48. A maior perda aqui é de 14.5446 vezes. São famílias diferentes das da
perda de 98.6596 da §90, então as duas não se comparam como melhora.

A maior perda vem do teto descartar um c cujos ramos a cota de Moon–Moser superestimou (M268). Uma v3 contaria os
maximais de fato também acima de 40 vértices, com o mesmo limite de 2^20, e deixaria a cota só para o que passa do
limite. Nos 48, pelas contas (só lr muda, porque os bits são m − maior − lr):
- **5 G(30,0.7) com cerejas:** c = 1 teria log2 ramos 14.8 e 80.2 bits (61.8 + 18.4). c = 2 tem um componente de 141
  vértices com mais de 2^20 maximais e voltaria à cota [relato: revisor]. A v3 escolheria c = 1 e fecharia a perda.
- **5 G(30,0.7), controle:** c = 1 teria log2 ramos 23.9 e 99.1 bits (85.0 + 14.1), abaixo dos 102.5 de c = 0. A perda
  de 1.2101 continua; é dos bits, como a de 4 G(45,0.6).
- **5 G(30,0.7) com triângulos:** o produto exato de c = 1 é 1133568 = 2^20.1 [relato: revisor, `rev91/med.js`], abaixo
  de 30. Então c = 1 teria cerca de 102.9 bits (84.5 + 18.4, conta) contra 0.0 de c = 0, e a v3 o escolheria. Mas c = 1
  morreu ali na primeira leva e de novo na repetição com 2700 s. Neste grafo, o teto só protegia a v2 porque a cota errava.

Então contar exato troca uma perda de 14.5446 por um grafo em que a regra pode não acabar. A v3 precisaria também de um
freio que não venha da contagem de ramos. A v3 não foi feita, e o teste dela fora da amostra teria de ser outro, porque
estes 48 já foram vistos.

Limites:
- 48 grafos de junção com peças idênticas, gerados por um só gerador (nota da §88); "fora da amostra" quer dizer
  parâmetros novos nas mesmas famílias, não famílias novas;
- ω(V), com W = V, e não por aresta;
- "tempo" e "> 2e10" são pisos. As levas tiveram cargas diferentes (primeira leva 12 processos; resto de c = 2 e v2,
  8; repetições, 5) e timeouts de 1200 s e 2700 s. A M266 mostra que um piso de tempo pode esconder custo pequeno em
  consultas. Repetiram-se as rodadas de c = 0 e c = 1 que morreram, não as de c = 2;
- a régua não conta a enumeração dos ramos nem a estimativa (M267);
- `CONFERE=1` usa grafos de até 14 vértices, então não exercita a cota nem componentes com mais de 40 vértices. Isso
  não afeta a exatidão, que vale para qualquer conjunto de cortes (§88); afeta só a escolha de c.

> **Nota (2026-12-01, revisor subagente Sonnet; APROVA COM CORREÇÕES, já aplicadas acima. Os números reproduzem e a
> M268 se sustenta):**
> - **Conferido pelo revisor.** `node juntar.js` dá saída idêntica a `j91.txt`. As escolhas de `forma91.txt` (8, 27 e
>   13) conferem. As cinco repetidas são todas as rodadas de c = 0 e c = 1 que morreram na primeira leva. Os tempos
>   citados saem dos arquivos que a seção nomeia. A ordem dos arquivos por `stat` está no parágrafo "Antes das rodadas".
>   `CONFERE=1` com a v2 dá 500 de 500. A busca por vocabulário proibido não achou nada.
> - **Medição independente** [relato: revisor subagente, `scratchpad/rev91/med.js`, Bron–Kerbosch próprio sobre os
>   json]. Na de cerejas com c = 1, os componentes do grafo de cortes têm 16 e 58 vértices, com 6 e 4800 maximais
>   (produto 28800). No controle, o produto é 15984000. Nos triângulos, 1133568. No c = 2 das cerejas, um componente de
>   141 vértices passa de 2^20 maximais. As contas da M269 conferem.
> - **Corrigido.**
>   - "Sozinho" virou "repetição com 5 processos".
>   - A M266 diz "consistente com a carga", e não que o tempo era piso da carga, e cita os 8 processos da v2.
>   - A M267 tirou o "60 vezes", porque os tempos vêm de cargas diferentes.
>   - A justificativa de não repetir c = 2 já não usa "não acabariam": a estimativa de 45 ou mais é a cota inflada.
>   - A M269 confere c = 2 e mostra que a v3 morreria nos triângulos. A comparação 14.5446 contra 98.6596 foi tirada,
>     porque as famílias são diferentes.
> - **Escopo da M268 (corrigido e ampliado).** O revisor apontou que três grafos não refutam a hipótese da M263 em
>   geral, e que a poda de ramos existe (`ramos 543 de 810`). O coordenador conferiu então as 17 rodadas da M263
>   (`c91/ramos-visitados.js`): todas visitaram todos os ramos, e o valor exato fica abaixo de 30 em todas.
> - **Defeito de ferramenta.** O pivô do Bron–Kerbosch de maximais maximiza |P ∩ N[u]|, e o padrão minimiza. A escolha
>   segue correta, mas é lenta. Não muda nenhum número desta seção. Registrado como OP-1046; a v3 da M269 é a OP-1045.

> **Nota (2026-12-01, depois da §92):** a morte de c = 1 na de 5 G(30,0.7) com triângulos veio do pivô do
> Bron–Kerbosch de maximais (OP-1046), e não dos ramos. Com o pivô mínimo, c = 1 acaba ali com 741199 consultas (§92,
> M270; `c92/rever91.js` → `c92/r91.txt`). Ali todos os ramos são visitados, e então as consultas não dependem do pivô;
> onde a poda de ramos age, elas podem depender (M270), e nas outras rodadas desta seção a conta não foi refeita.
> Ficam superadas, e não se reescrevem (os números novos são de `r91.txt`):
> - "o melhor c fixo é 0 em 6 grafos, 1 em 30 e 2 em 12": passa a 5, 31 e 12;
> - "c = 1 morre por tempo na de 5 G(30,0.7) com triângulos", antes da M265: c = 1 passa a acabar nos 48;
> - na tabela, a coluna da v1: ela escolhe c = 1 nos triângulos e passa a acabar nos 48, a ficar no custo do melhor c
>   fixo em 46, com maior perda 2.7363 (4 G(45,0.6) com cerejas) e pior caso 144046621;
> - na tabela e na M265, a v2 fica no custo do melhor c fixo em 44, não 45. A maior perda dela é 1239.3356, nesse grafo,
>   e não 14.5446. O pior caso dela (918594341) já não é o do oráculo, que cai para 144046621;
> - na M265, a tabela de contrastes: v2 contra c = 1 passa de 14/31/3 a 13/31/4, e contra a v1 de 1/46/1 a 0/46/2;
> - na M265, "as três perdas" (agora são quatro, e a maior é a de triângulos), "ela morre na de 5 G(30,0.7) com
>   triângulos" (a v1) e "ali o teto salvou a v2";
> - na M266, "c = 1 morreu de novo na de G(30,0.7) com triângulos";
> - na M267, o tempo de c = 1 na de cerejas é do pivô lento: 865360 ms ali, 1395 ms com o pivô mínimo, em outra carga.
>   O de 10 G(15,0.6) (M266 e M267) não foi refeito, e ali boa parte do tempo pode ser a enumeração de 2^27.7 ramos;
> - na M269, "acerta 45 de 48", "tem o pior caso do oráculo", "a maior perda aqui é de 14.5446 vezes", o parágrafo
>   final ("a v3 precisaria também de um freio [...]. A v3 não foi feita"), "c = 1 morreu ali [...]. Neste grafo, o teto só protegia a v2 porque a cota errava" e "contar exato troca
>   uma perda de 14.5446 por um grafo em que a regra pode não acabar". A v3 escolhe c = 1 ali e acaba (`c92/r91.txt`);
> - na nota do revisor, "não muda nenhum número desta seção" sobre o pivô.
>
> As rodadas de c = 2 que morreram nesta seção não foram refeitas com o pivô novo.

## 92. A v3 do corte automático fora da amostra (acréscimo de 2026-12-01)

Pedido do dono em chat, 2026-12-01 ("Sim, tentar a v3"). A M269 deixou a v3 desenhada e não feita: contar os maximais de
fato também acima de 40 vértices (OP-1045). Ela também deixou uma objeção: na de 5 G(30,0.7) com triângulos, contar exato
leva a c = 1, que morreu duas vezes por tempo. A M270 mostra que essa morte veio do pivô, não dos ramos. A v3 testada aqui
é só a contagem exata, sem freio novo. O teto 30 da §90 fica congelado.

**M270. O pivô.** O Bron–Kerbosch que conta e enumera os maximais do grafo de cortes escolhia o pivô de maior
|P ∩ N[u]|. Para conjuntos independentes maximais, o pivô que poda é o de menor (OP-1046). Com `PIVO=min`, o conjunto de
maximais é o mesmo e ω não muda; muda a ordem em que os ramos são visitados, e com ela o tempo:
- `CONFERE=1` dá 500 de 500 com o padrão e com `PIVO=min RAMOS_EXATOS=1 RAMOS_MAX=30 CORTE=auto`.
- Nas três de 5 G(30,0.7) da §91, c = 1 com `PIVO=min` (`c92/p92-rever91-c1.txt`): controle 6676634 consultas, ramos
  15984000 de 15984000, 92159 ms; cerejas 22875548, ramos 28800 de 28800, 1395 ms; triângulos 741199, ramos 1133568 de
  1133568, 6343 ms. Os dois primeiros custos são os de `c91/j91.txt`, e os ramos são os que a M268 e o revisor da §91
  contaram. Na §91 a de cerejas levou 865360 ms (repetição, 5 processos), e a de triângulos morreu com 1200 s e com
  2700 s. As cargas são diferentes (esta rodada dividiu a máquina com as repetições da M276), então os tempos dão a
  direção, não a razão.
- Onde a poda de ramos age (X < Y em `ramos X de Y`), a ordem pode mudar as consultas e os ramos visitados [relato:
  revisor subagente, `scratchpad/rev92/pivo.sh`, conferido pelo coordenador em `rev92/pivo.out`]. Em 6 G(30,0.65) com
  cerejas, c = 1, as consultas vão de 67379 (pivô antigo) a 70610 (mínimo), com ramos 2 de 576 nos dois; em 8 G(24,0.65)
  com cerejas, c = 1, as consultas são 138448 nos dois e os ramos visitados vão de 282 a 302 de 896. Nas três de
  5 G(30,0.7), X = Y, e as consultas não dependem do pivô.

Isso muda a §91 (`c92/rever91.js` → `c92/r91.txt`). Na de triângulos o melhor c fixo passa a ser c = 1, com 741199, e a
v2 fica com c = 0, 918594341: perde 1239.3356 vezes. A v2 passa a acertar 44 de 48, e não 45. A maior perda dela passa
de 14.5446 para 1239.3356. O pior caso dela (918594341) deixa de ser o do oráculo, que cai para 144046621 (5 G(45,0.65)).
As rodadas de c = 2 que morreram na §91 não foram refeitas com o pivô novo; se alguma acabar, estes números mudam de novo.
A nota no fim da §91 diz quais frases ela atinge.

**M271. A v3.** `CORTE=auto RAMOS_MAX=30 PIVO=min RAMOS_EXATOS=1`. A única mudança de regra em relação à v2 é que
`log2Maximais` conta os maximais também em componentes com mais de 40 vértices, parando em 2^20 por componente; acima
disso volta à cota de Moon–Moser. Os bits e o teto são os da v2. [juizo] Não se pôs freio novo. A razão que a OP-1045
dava para ele era a morte da M269, e a M270 mostra que era o pivô. Um freio desenhado agora seria desenhado sem um caso
que o pedisse.

**Como se mediu.**
- **Grafos:** 48 novos, nenhum dos 88 da §90 nem dos 48 da §91. São 16 configurações de junção, cada uma em controle,
  cereja e triângulo, geradas por `corrida-final.js` com `DUMP`. A lista e o critério estão no cabeçalho de
  `c92/rodar.sh`. Peças de 20 a 40 vértices, densidade 0.65 a 0.75, onde o grafo de cortes tem componentes com mais de
  40 vértices e a cota pesa. É onde v2 e v3 podem divergir, então a lista puxa para o lado em que se esperava a v3
  ganhar. Ela inclui também peças pequenas com muitos ramos (7 G(20,0.7), 8 G(24,0.65)), onde contar exato pode deixar
  passar um c caro em tempo.
- **Antes das rodadas:** as escolhas da v2 e da v3 em cada grafo ficaram em `c92/forma92.txt` (`SO_ESTIMA=1`, 288
  linhas `FORMA`). A v2 escolhe c = 0 em 15, c = 1 em 30 e c = 2 em 3; a v3, c = 0 em 13, c = 1 em 29 e c = 2 em 6. As
  duas divergem em 5. Hora dos arquivos (`stat`): `rodar.sh` criado às 19:00:16, `forma92.txt` escrito de 19:00:39 a
  19:06:20, e `p92-c0.txt` criado às 19:06:28.
- **Opções:** `PIVO=min ROTULOS=1 SO_PEDACOS=1 CAP=2e10`, `timeout 1200`, 8 processos. Todas as rodadas usam o pivô
  mínimo, então as comparações entre elas são consistentes. A v2 de fato usa o pivô antigo; o custo dela aqui é o do c
  que ela escolhe, medido com o mínimo (M270).
- **O que se rodou:** c = 0, 1, 2 fixos nos 48, uma rodada de c por vez, e depois a v3 direto.
  Dez rodadas que morreram e podiam mudar o veredito foram repetidas com `timeout 2700` (`p92-repete-c0.txt`,
  `p92-repete-c1.txt`, `p92-repete-c2.txt`): as quatro de c = 1; três de c = 0 (a controle de 5 G(30,0.75), onde a
  v3 escolhe c = 0, e as duas em que c = 0 podia ser o melhor); e as três de c = 2 em 5 G(30,0.75), onde nenhum c tinha
  acabado. Rodaram em três levas de 4, 3 e 3 processos; as de c = 1 em 5 G(30,0.75) com 7 GB de heap
  (`--max-old-space-size=7168`), porque na primeira leva tinham parado por falta de memória (código 134).
- **Junção:** `c92/juntar.js` → `c92/j92.txt`. O custo de uma regra é o do c fixo que ela escolhe. A v3 rodada direto
  custou o mesmo que o c fixo escolhido em 47 de 48; a outra é a controle de 5 G(30,0.75), em que a v3
  direto morreu com 1200 s e o c = 0 que ela escolhe acabou na repetição com 2700 s (M276). ω é igual entre todos os jeitos que acabaram ("omega diverge em
  0").

O teste discrimina: o melhor c fixo é 0 em 11 grafos, 1 em 29 e 2 em 6. Em 2 nenhum c fixo acaba: cerejas e
triângulos de 5 G(30,0.75) (M276).

| | v2 (cota acima de 40) | v3 (contagem exata) |
|---|---|---|
| acaba, nos 48 | 46 | 46 |
| custo igual ao do melhor c fixo, nos 46 em que algum acaba | 39 | 44 |
| maior razão sobre o melhor c fixo | 9356.1545 (7 G(26,0.7) com triângulos) | 30.0302 (5 G(32,0.7), controle) |
| pior caso nos 46 | 2249163407 | 21790137, igual ao do melhor c fixo por grafo |

"Acaba" conta o c que a regra escolhe. A v3 rodada direto acabou em 45: na controle de 5 G(30,0.75) ela morreu com
1200 s (M276). O 44 de 46 pode cair, porque 18 rodadas de c = 2 que morreram não se repetiram (M276).

**M272.** A v3 acaba em todo grafo em que algum c fixo acaba, e nunca custa mais que a v2: contra ela, custa menos em
5, igual em 43, mais em 0. Contra cada c fixo ("tempo" e "> 2e10" contam como infinito, e dois infinitos
empatam):

| | custa menos | igual | custa mais |
|---|---|---|---|
| v3 contra c = 0 | 34 | 13 | 1 |
| v3 contra c = 1 | 13 | 34 | 1 |
| v3 contra c = 2 | 28 | 20 | 0 |
| v2 contra c = 0 | 32 | 15 | 1 |
| v2 contra c = 1 | 10 | 35 | 3 |
| v2 contra c = 2 | 28 | 17 | 3 |

**M273.** As cinco divergências, todas a favor da v3. Em todas, a v2 descartou ou rebaixou um c porque a cota inflou
os ramos dele, e a contagem exata os pôs no lugar (log2 ramos: v2 → v3):
- **7 G(26,0.7) com triângulos:** c = 1, 34.9 → 17.5. A v2 passou do teto e ficou com c = 0, 2249163407; a v3 fica
  com c = 1, 240394. Perda da v2: 9356.1545 vezes.
- **7 G(20,0.7) com triângulos:** c = 1, 40.7 → 25.9. A v2 ficou com c = 0, 6207199; a v3 com c = 1, 93593 (66.3212
  vezes).
- **6 G(30,0.65) com triângulos:** c = 2, 48.3 → 24.6. A v2 ficou com c = 1, 4856946; a v3 com c = 2, 560200.
- **4 G(32,0.7) com cerejas:** c = 2, 50.3 → 23.7. c = 1 custa 5576183, c = 2 custa 1511953.
- **8 G(24,0.65) com triângulos:** c = 2, 34.9 → 21.3. c = 1 custa 1836744, c = 2 custa 166084.

As duas perdas da v3, e a v2 perde o mesmo nas duas, são dos bits. A maior é a de 5 G(32,0.7), controle: as duas escolhem c = 1 (107.4 bits, log2 ramos
21.6) contra c = 0 (82.0 bits, 14.0), e c = 0 custa 690236 contra 20727958. A contagem é a mesma nas duas regras. A
outra é a controle de 7 G(20,0.7), 1.3590 vez (M276). Os bits erram como nas perdas de 4 G(45,0.6) e de 5 G(30,0.7)
controle na §91.

**M274.** A contagem exata confere com a enumeração. Em 115 rodadas de c fixo que acabaram (com as repetições), o
log2 ramos da v3 em `forma92.txt` fica a até 0.06 do log2 de `ramos X de Y` em 111. Nas outras 4 ele fica acima, porque algum componente
chegou a 2^20 maximais e a v3 voltou à cota. Abaixo do real, nenhuma.

**M275.** O tempo. A régua não conta a enumeração dos ramos (§90). A v3 rodada direto, com 8 processos, levou no máximo
302417 ms entre as que acabaram, na de 7 G(20,0.7) com triângulos, que tem 2^25.9 ramos estimados em c = 1. O tempo da v3 direto inclui a estimativa, que conta os maximais de c = 0, 1 e 2: na controle de
7 G(20,0.7) ela levou 20040 ms, e c = 0 fixo, que é a escolha dela, 314 ms. Duas rodadas de c fixo mostram o custo que a
régua não vê, porque enumeram centenas de milhões de ramos com poucas consultas:
- **5 G(30,0.75), controle, c = 0:** 12725261 consultas em 2090819 ms, ramos 422707200 de 422707200;
- **7 G(20,0.7), controle, c = 1:** 231252 consultas em 1825717 ms, ramos 311040000 de 311040000 (2^28.21).

Os dois ficam abaixo do teto 30. [juizo] O teto 30 mede ramos em log2, e a 2^28 já custa meia hora de enumeração. Ele
foi escolhido em consultas na §90, e em tempo é frouxo.

**M276. As mortes.** Primeira leva: c = 0 morreu em 5, c = 1 em 4, c = 2 em 21 e a v3 direto em 1. Depois das
repetições:
- **5 G(30,0.75), cerejas e triângulos:** nenhum c acaba. c = 0 passa de 2e10 (v3 direto, 887719 e 985316 ms). c = 1
  parou, com 7 GB, num `RangeError: Invalid array length` ao guardar os maximais de um componente do grafo de cortes.
  Neste Node, `push` lança esse erro ao chegar a 134217728 = 2^27 elementos (`node -e`, medido pelo revisor e pelo
  coordenador). Então algum componente tem mais de 134217728 maximais. c = 2 ficou sem
  memória (código 134) nas duas levas.
- **5 G(30,0.75), controle:** c = 0 acabou na repetição (acima). c = 1 e c = 2 morreram como nas outras duas. A v3 e a v2
  escolhem c = 0, o único que acaba; a v3 direto morreu com 1200 s e 8 processos.
- **7 G(20,0.7), controle:** c = 1 acabou na repetição, com 231252 consultas contra 314268 de c = 0, e passou a ser o
  melhor c fixo. A v3 e a v2 escolhem c = 0 (105.0 bits contra 95.8) e perdem 1.3590 vez em consultas; em tempo, c = 0
  é o certo (314 ms contra 1825717 ms).
- **c = 0 em 5 G(32,0.7) com triângulos e em 6 G(32,0.7) com cerejas:** passou de 2e10 na repetição.
- **As outras 18 de c = 2** não se repetiram. Em todas a v3 estima log2 ramos de 58.4 ou mais, e nunca escolhe c = 2
  ali; elas só mudariam a contagem de "igual ao melhor".

**M277.** [juizo] Resposta ao pedido. Nestes 48, a v3 faz o que a M269 esperava, e sem o freio: fecha as perdas que
vinham da cota, acaba em todo grafo em que algum c fixo acaba e tem o pior caso do oráculo. O critério de morte da
OP-1045 (morrer por tempo onde algum c fixo acaba, ou pior caso acima do da v2) não se cumpriu. A morte da v3 direto
na controle de 5 G(30,0.75) não o cumpre: o c = 0 que ela escolhe é o único que acaba, e precisou de 2090819 ms, mais
que os 1200 s que a v3 direto teve; com o mesmo piso, ele também morreria. A v3 direto não rodou com 2700 s. Lido ao pé
da letra ("morre por tempo num grafo em que algum c fixo acaba"), o critério é ambíguo ali.

O teto 30 não mudou o custo de nenhum grafo. Só os bits da v3, sem teto, escolhem o mesmo c em 46 dos 48 e dão acaba
46, igual ao melhor fixo 44, maior razão 30.0302 (`j92.txt`, linhas "sem teto"). Nos outros 2, cerejas e triângulos de
5 G(30,0.75), sem teto se escolheria c = 2 (log2 ramos 79.2, a cota, e 57.8 bits contra 1.7 de c = 0); nenhum c fixo
acaba ali, e c = 2 ficou sem memória. Na §91 corrigida, a v1 (só bits, com a cota) também fica
em 46 de 48 (`r91.txt`). [hipotese] Com a contagem exata, o lr já entra nos bits (m − maior − lr) e o teto pode ser
dispensável; nestes 48 ele não foi posto à prova em custo. Nos 2 grafos em que muda a escolha ele barra um c de muitos
ramos que os bits preferem, mas ali nenhum c acaba. A perda que sobra é dos
bits (M273). [hipotese] O próximo erro da regra está nos bits, que contam o tamanho de m − maior − lr e não o custo das
peças.

Dentro da amostra, nos 48 da §91 (`c92/forma91-v3.txt`, `rever91.js` → `r91.txt`), a v3 muda duas escolhas da v2,
as duas de c = 0 para c = 1 nas de 5 G(30,0.7): cerejas (332715061 → 22875548) e triângulos (918594341 → 741199). Ela
fica no custo do melhor c fixo em 46 de 48, a maior perda é a de 4 G(45,0.6) com cerejas (2.7363, dos bits), e o pior
caso é o do oráculo, 144046621. Isso não é teste: a v3 foi desenhada depois de ver estes grafos.

Limites:
- 48 grafos de junção com peças idênticas, de um só gerador; "fora da amostra" quer dizer parâmetros novos nas mesmas
  famílias. A lista puxa para onde a v3 deveria ganhar;
- o teto 30 foi escolhido na §90, nos dados dela; aqui só se congelou;
- ω(V), com W = V, e não por aresta;
- "tempo" e "> 2e10" são pisos, e o código 134 (memória do Node acabou) conta como "tempo", e o
  `RangeError` de c = 1 também. As repetições correram com menos processos que a primeira leva, então os tempos das
  duas não se comparam;
- 18 rodadas de c = 2 que morreram não se repetiram (M276). A M274 só confere rodadas que acabaram;
- a v2 foi medida com o pivô mínimo, e o pivô pode mudar as consultas onde a poda age (M270);
- a régua não conta a enumeração nem a estimativa (M275);
- `CONFERE=1` usa grafos de até 14 vértices, então não exercita componentes com mais de 40 vértices nem o limite de
  2^20. A exatidão de ω vale para qualquer conjunto de cortes (§88); a contagem exata afeta só a escolha de c, e a M274 a
  confere contra a enumeração.

> **Nota (2026-12-01, revisor subagente Sonnet; APROVA COM CORREÇÕES, já aplicadas acima):**
> - **Conferido pelo revisor.** `node juntar.js` e `node rever91.js` dão saída idêntica a `j92.txt` e `r91.txt`. A
>   ordem dos arquivos por `stat` e as escolhas de `forma92.txt` (15/30/3 e 13/29/6) conferem. As mortes por arquivo
>   somam as dez repetições citadas. `CONFERE=1` dá 500 de 500 com o padrão e com a v3. A M274, refeita por script
>   próprio (`rev92/m274.js`), dá 115, 111, 4 e 0. Os números da M270, M273, M275 e M276 batem com os arquivos que a
>   seção nomeia. A busca por vocabulário proibido (`grep -i -E`) não achou nada; não teve controle positivo.
> - **Corrigido: o pivô muda a ordem, não só o tempo.** A M270 dizia que o pivô só muda o tempo. Medido pelo revisor
>   (`rev92/pivo.sh`): onde a poda de ramos age, ele muda consultas ou ramos visitados (6 G(30,0.65) e 8 G(24,0.65) com
>   cerejas). A M270, as opções, a nota da §91 e os limites dizem isso agora. Os números trocados na §91 são só os de
>   rodadas em que X = Y.
> - **Corrigido: a nota da §91.** Faltavam na lista a coluna da v1, a distribuição do melhor c, "cada c fixo deixa algum
>   grafo sem acabar" (via "c = 1 passa a acabar"), os contrastes da M265 e o primeiro parágrafo da M269. O coordenador
>   pôs essas contas em `rever91.js`, em vez de usar as do revisor feitas à mão. O tempo de 10 G(15,0.6) não foi
>   refeito, e a nota já não o atribui ao pivô.
> - **Corrigido: a leitura do `RangeError`.** Não é o limite de 2^32 − 1 da especificação: neste Node, `push` lança o
>   erro em 134217728 elementos. O revisor e o coordenador mediram isso com `node -e`.
> - **Corrigido: M277 e a tabela.** Agora dizem que a v3 direto morreu com 1200 s onde c = 0 precisou de 2090819 ms. Por
>   isso o critério da OP-1045 é ambíguo ali. "Acaba 46" conta a escolha; a v3 direto acabou em 45.
> - **Só nota.** O cabeçalho de `c92/rodar.sh` diz que "a §91 mostrou a v3 ganhando em duas junções". A §91 calculou
>   isso sem rodar (M269). O arquivo não foi editado depois das rodadas.
> - **Depois da revisão.** O coordenador acrescentou a linha "sem teto" do `juntar.js` e o parágrafo da M277 sobre o
>   teto.

> **Nota (2026-12-01, segundo revisor subagente Sonnet, sobre o que o primeiro não viu; APROVA COM CORREÇÕES, já
> aplicadas):**
> - **Corrigido: o teto muda escolhas.** A M277 dizia que o teto não mudou nenhuma escolha. O revisor rodou a regra sem
>   teto nos 48 (`rev92b/semteto.txt`): ela escolhe outro c em 2, as de 5 G(30,0.75) com adversário. O bloco "sem
>   teto" do `juntar.js` pulava os grafos em que nenhum c acaba antes de listar a mudança; foi corrigido, e `j92.txt`
>   regenerado lista os dois.
> - **Corrigido fora da seção.** O estado do lab e o roteiro citavam números da §91 que a nota dela supera, e o estado
>   dizia que o freio "se mostrou desnecessário" (a v3 mantém o teto). As notas das OP-1045 e OP-1046 ganharam as
>   ressalvas da M270 e da M277. Os comentários de `aresta-pedacos-exato.js` que diziam que o pivô muda só o tempo
>   foram corrigidos; o de `c92/rodar.sh` fica como está, porque o arquivo é o pré-registro.
> - **Conferido.** `node juntar.js` e `node rever91.js` reproduzem; a regra sem teto do código é a que o `juntar.js`
>   simula; o pivô mínimo é o de Tomita, e `u = -1` não ocorre; a busca por vocabulário proibido, com controle
>   positivo, não achou nada.

## 93. O teto 30 morde? A v4 do corte automático fora da amostra (acréscimo de 2026-12-02)

Pedido do dono em chat, 2026-12-01 ("faça uma revisão depois siga para o proximo passo"). O próximo passo deixado pela
§92 tinha duas partes. Esta seção faz a segunda: testar, num conjunto em que o teto 30 morda, se ele é dispensável com
a contagem exata (M277). A primeira, um critério que estime o custo das peças, fica para depois.

**M278. Onde o teto mordia, na amostra.** Nos grafos da §90, a contagem da v3 para em 2^20 maximais por componente e
volta à cota de Moon–Moser. A cota pode passar de 30, e o teto descarta o c. Três grafos da §90 em que isso acontecia
com c = 1, rodados com c = 1 e `PIVO=min` (`c93/teto-c1-g90.txt`, `timeout 1200`). A §90 rodou sem `PIVO=min` e com
`timeout 2700` (`c90/rodar.sh`); a morte de c = 1 ali pode ser do pivô (M270). "Controle" aqui é o tipo de grafo
(sem adversário):
- **6 G(30,0.7), controle:** 5246232 consultas, ramos 38213120 de 38213120 (2^25.19), 250135 ms. c = 0, o escolhido,
  custou 207667026 na §90 (`c90/j90.txt`): 39.58 vezes mais. Com `PIVO=min`, c = 0 dá as mesmas 207667026 consultas e
  os mesmos ramos, 3456 de 3456 [relato: revisor subagente da §93, rodada própria, sem arquivo no repositório].
- **8 G(30,0.7) com triângulos:** 555747 consultas, ramos 163005696 de 163005696 (2^27.28), 920043 ms. Na §90 nenhum
  c fixo acabou ali (`c90/j90.txt`); c = 1 "custa menos" só porque c = 0 não acabou.
- **8 G(30,0.7), controle:** morreu sem deixar linha `PEDACOS`, `RangeError` nem mensagem de heap, o que indica tempo
  (1200 s); o "codigo 1" do arquivo é o do `grep` que filtrava a saída, e o código do Node não foi guardado. c = 0, o
  escolhido, custou 31867461 (`c90/j90.txt`).

As três correram juntas, com 3 processos.

Nos dois primeiros, o teto descartou um c que acaba e custa menos, porque a cota pôs os ramos acima de 30, e os de
fato são 2^25.19 e 2^27.28.

**M279. A v4.** `RAMOS_ADAPTA=1` sobre a v3. Um componente que bateu 2^20 é recontado até
min(2^(30 − piso dos outros), 2^22), em que "piso dos outros" é a soma do que se sabe dos demais componentes do mesmo c
(o log2 exato, ou 20 onde se parou na cota). Se a recontagem acaba antes do limite, o componente sai exato. Se bate
2^(30 − piso dos outros), o c chega a 30 ou mais. Se bate só 2^22, fica a cota, com piso 22: a v4 só resolve
componentes com até 2^22 maximais (e até 2^(30 − piso dos outros)). Teto 30 e limite 2^22
congelados antes das rodadas. [juizo] O limite 2^22 veio de uma primeira versão sem limite que passou de 600 s num
grafo da amostra, recontando um componente de c = 2 com 174 vértices [relato: rodada de diagnóstico desta sessão, sem
arquivo]. `CONFERE=1` dá 500 de 500 com a v4; ele só garante ω, porque os grafos dele têm até 14 vértices e não
acionam a recontagem.

Na amostra (`c93/amostra.sh` → `c93/amostra-v4.txt`), a v4 muda duas escolhas da v3, as duas de c = 0 para c = 1:
a controle de 6 G(30,0.7) (log2 ramos de c = 1: 51.5 na cota → 25.2 contado) e a de 8 G(30,0.7) com triângulos
(54.8 → 27.3). Na controle de 8 G(30,0.7), c = 1 já sai contado na v3, com 30.4 (sem cota; não é efeito da v4), passa
do teto, e as duas ficam com c = 0; c = 1 morreu ali (acima). Nas de 5 G(30,0.75) com cerejas e com triângulos, as duas escolhem c = 0. A estimativa da v4
levou de 158513 a 247855 ms por grafo, contra 34369 a 65455 ms da v3, com 14 processos numa máquina de 12 núcleos (as
10 estimativas e as 4 repetições abaixo). Isso é a amostra em que a v4 foi desenhada, não teste.

**Como se mediu.**
- **Grafos:** 24 novos, nenhuma (t, m, p) dos 88 da §90, dos 48 da §91 nem dos 48 da §92. São 8 configurações de
  junção (6 a 9 peças G(28..31, 0.68..0.72)), cada uma em controle, cereja e triângulo, geradas por
  `corrida-final.js` com `DUMP`. A lista e o critério estão no cabeçalho de `c93/rodar.sh`: as famílias em que a cota
  mudou a decisão do teto na §90. É onde v3 e v4 podem divergir, então a lista puxa para o lado em que se esperava a v4
  ganhar; a v4 foi desenhada olhando três grafos da §90.
- **Antes das rodadas:** as escolhas da v3 e da v4 em cada grafo ficaram em `c93/forma93.txt` (`SO_ESTIMA=1`, 144
  linhas `FORMA`, 8 processos), escrito de 00:18:33 a 00:28:06 de 2026-12-02 (saída do job). Hora dos arquivos
  (`stat`): `rodar.sh` criado às 00:18:21, `juntar.js` às 00:19:05, `forma93.txt` fechado às 00:28:06.437 e
  `p93-c0.txt` criado às 00:28:06.849. A janela de 00:18:33 a 00:28:06 está só na saída do job, não em arquivo.
  `juntar.js` foi modificado às 02:22:36, depois das rodadas, para acrescentar as duas últimas linhas `RESUMO` (v4
  contra v3 na estimativa; log2 ramos contado acima de 30). O resto é o das 00:19:05, mas a versão anterior não foi
  guardada (o diretório ainda não estava no Git), então isso não se prova por arquivo. A v3 e a v4 escolhem c = 0 em 13, c = 1 em 11 e c = 2 em 0. A regra sem teto
  (maior bits da v3, empate no menor c) é calculada depois, pelo `juntar.js`, sobre as mesmas linhas.
- **Opções:** `PIVO=min ROTULOS=1 SO_PEDACOS=1 CAP=2e10`, 8 processos, `timeout 1200` para c = 0 e c = 1 e
  `timeout 600` para c = 2, fixados no cabeçalho antes. Uma rodada de c por vez.
- **Repetições:** as quatro rodadas que decidem a M281 (c = 1 nas controles de 7 G(31,0.7), 8 G(30,0.72) e
  9 G(30,0.7); c = 2 em 7 G(31,0.7) com triângulos) foram repetidas com `timeout 2700`, em 4 processos, junto com as
  estimativas da amostra (`p93-repete-c1.txt`, `p93-repete-c2.txt`). Quais repetir foi decidido depois das rodadas.
- **Junção:** `c93/juntar.js` → `c93/j93.txt`. O custo de uma regra é o do c fixo que ela escolhe. ω é igual entre todos
  os jeitos que acabaram ("omega diverge em 0").

O melhor c fixo é c = 0 em 6 grafos e c = 1 em 10. c = 2 morreu nos 24, e em 8 nenhum c fixo acaba (M285).

| | v3 | v4 | sem teto |
|---|---|---|---|
| acaba, nos 24 | 16 | 16 | 12 |
| custo igual ao do melhor c fixo, nos 16 em que algum acaba | 16 | 16 | 12 |
| maior razão sobre o melhor c fixo | 1.0000 | 1.0000 | infinita (4 grafos, M281) |
| pior caso nos 16 | 212865944, igual ao do melhor c fixo por grafo | 212865944 | não acaba |

"Acaba" conta o c que a regra escolhe; v3 e v4 não foram rodadas direto. O 16 de 16 discrimina menos do que parece: em
9 dos 16 só um c fixo acaba, e a regra só precisa não escolher um que morre; em 7 acabam dois, e ali a v3 fica com o
melhor nos 7 [relato: revisor subagente, `awk` sobre `j93.txt`].

**M280. A v4 é a v3 aqui.** As duas escolhem o mesmo c nos 24 (v4 contra v3: custa menos 0, igual 24, mais 0). Nas 72
estimativas, a recontagem subiu o piso em 21 e não terminou antes do limite em nenhuma: o log2 ramos e o número de
cotas são os mesmos da v3 nas 72 (`j93.txt`, "v4 contra v3 na estimativa"). O caso da M278, um componente com 2^20 a
2^22 maximais que decide o teto, não apareceu nestes 24.

**M281. O teto morde, e salva.** A regra sem teto escolhe outro c em 11 dos 24. Em 7 deles nenhum c fixo acaba. Nos
outros 4, a v3 acaba e a escolha sem teto morre:
- **7 G(31,0.7), controle:** v3 c = 0, 9050446; sem teto c = 1 (158.4 bits contra 136.8, log2 ramos 30.6).
- **7 G(31,0.7) com triângulos:** v3 c = 1, 44545293; sem teto c = 2 (154.5 bits contra 134.2, log2 ramos 35.5).
- **8 G(30,0.72), controle:** v3 c = 0, 79365061; sem teto c = 1 (178.3 bits contra 158.2, log2 ramos 35.7).
- **9 G(30,0.7), controle:** v3 c = 0, 35756117; sem teto c = 1 (209.3 bits contra 191.5, log2 ramos 33.7).

Nos quatro, o log2 ramos do c descartado é contado, não cota (`j93.txt`, "log2 ramos exato (sem cota) acima de 30").
Então a [hipotese] da M277 não vale neste conjunto: com a contagem exata, o lr entra nos bits, mas os bits ainda
preferem um c de 2^30.6 a 2^35.7 ramos. Nos quatro, esse c deixa a maior peça com cerca de metade do tamanho
(60 → 28, 56 → 27, 56 → 26, 58 → 27, em `forma93.txt`), e o ganho em m − maior passa da perda em lr; esse c não acaba. Com 2700 s as quatro escolhas sem teto morreram de novo (M285); o c da v3 acabou ali em no máximo 844457 ms. Um dos quatro é marginal: em 7 G(31,0.7), controle, o c descartado tem
log2 ramos 30.6, 0.6 acima do teto; os outros três ficam de 33.7 a 35.7. [juizo] Só quanto a acabar, os dados põem o
teto necessário entre 27.28 (c = 1 acabou em 920043 ms, M278) e 30.6 (morreu com 2700 s), e não exatamente em 30.

**M282.** Contra cada c fixo ("tempo" e "> 2e10" contam como infinito, e dois infinitos empatam):

| | custa menos | igual | custa mais |
|---|---|---|---|
| v3 (e v4) contra c = 0 | 10 | 14 | 0 |
| v3 (e v4) contra c = 1 | 6 | 18 | 0 |
| v3 (e v4) contra c = 2 | 16 | 8 | 0 |
| sem teto contra c = 0 | 9 | 12 | 3 |
| sem teto contra c = 1 | 3 | 20 | 1 |
| sem teto contra c = 2 | 12 | 12 | 0 |

**M283. A estimativa confere.** Em 23 rodadas de c fixo que acabaram e contaram ramos, o log2 ramos da v4 em
`forma93.txt` fica a até 0.06 do log2 de `ramos X de Y` nas 23 (`j93.txt`). Nenhuma delas tinha componente na cota, e
o maior log2 ramos entre elas é 26.8: a conferência não cobre a faixa de 27 a 30 nem a cota, onde o teto decide.

**M284. O tempo.** A régua não conta a enumeração dos ramos (§90, M275). Entre as escolhas que acabam, a mais lenta é
c = 1 em 7 G(31,0.7) com triângulos: 844457 ms, log2 ramos 26.8. Na controle de 6 G(31,0.7), c = 1 é o melhor em
consultas (2848788 contra 3128827 de c = 0) e leva 672190 ms, contra 331 ms de c = 0: 2031 vezes mais tempo, com
log2 ramos 26.7. Os tempos são de rodadas com 8 processos. [juizo] Como na M275, o teto 30 é frouxo em tempo: perto de
2^27 a enumeração já custa de 10 a 15 minutos. Isso vem de três pontos (672190, 844457 e 920043 ms, com 8 ou 3
processos), não de uma medida controlada.

**M285. As mortes.** Primeira leva: c = 0 morreu em 12, c = 1 em 13 e c = 2 nos 24, todas por tempo (código 124).
As quatro repetidas com 2700 s (M281) morreram de novo por tempo. As outras não se repetiram. Em 8 grafos nenhum c fixo
acaba, e ali as três regras empatam em "não acaba". c = 2 morreu nos 24; a v3 dá a ele log2 ramos de 35.5 ou mais em
todos, na cota em 23 (`forma93.txt`), e nem a v3 nem a v4 o escolheram.

**M286.** [juizo] Resposta ao pedido. Neste conjunto, o teto 30 não é dispensável: ele mudou 11 escolhas, e em 4 delas
salvou a regra de escolher um c que não acaba, sem nunca custar mais que a regra sem teto (v4 contra sem teto: custa
menos 4, igual 20, mais 0). A contagem exata não substitui o teto, porque os bits ainda preferem cortes com muitos
ramos. A v4 não mudou nada fora da amostra; o ganho dela é o da M279, em dois grafos da amostra em que foi desenhada.
[juizo] Fica a v3 como regra, e a escolha é discutível. Contra a v4: a estimativa custa mais (na amostra, de 158513 a
247855 ms por grafo, contra 34369 a 65455 ms da v3, com a máquina sobrecarregada) e não mostrou ganho fora da amostra.
A favor dela: não perdeu em nenhum dos 24, na amostra troca c = 0 por c = 1 com ganho de 39.58 vezes e de "não acaba"
para "acaba", e a estimativa a mais é pequena ao lado de enumerações de 4 a 15 minutos. A decisão não foi
pré-registrada. A v4 fica no código, desligada (`RAMOS_ADAPTA=1`), para um conjunto em que componentes de 2^20 a
2^22 decidam o teto.

Limites:
- 24 grafos de junção com peças idênticas, de um só gerador; "fora da amostra" quer dizer parâmetros novos nas mesmas
  famílias. A lista puxa para onde a v4 deveria ganhar, e não achou onde;
- em 8 dos 24 nenhum c fixo acaba, e ali nenhuma regra se distingue de outra;
- c = 2 teve 600 s, e morreu nos 24; se algum acabasse com mais tempo, a contagem de "igual ao melhor" poderia cair;
- teto 30 e limite 2^22 foram escolhidos com dados da §90; aqui só se congelaram;
- ω(V), com W = V, e não por aresta;
- "tempo" e "> 2e10" são pisos;
- a régua não conta a enumeração nem a estimativa (M284);
- "sem teto" é só a regra de maior bits; não se testaram outros tetos nem uma regra que pese lr de outro jeito;
- a v4 não foi posta à prova: nenhum dos 24 acionou uma recontagem que decidisse o teto (M280);
- quais rodadas repetir e as duas linhas `RESUMO` acrescentadas ao `juntar.js` vieram depois dos resultados.

> **Nota (2026-12-02, revisor subagente Sonnet; APROVA COM CORREÇÕES, já aplicadas acima):**
> - **Conferido pelo revisor.** `node juntar.js` reproduz `j93.txt` byte a byte (`cmp`). A regra sem teto do
>   `juntar.js` é a do código sem `RAMOS_MAX`; `SO_ESTIMA=1` sem teto em dois grafos escolheu o mesmo c, e o
>   arredondamento dos bits a uma casa não troca nenhuma escolha (`scratchpad/rev93/emp.js`). Todos os números da
>   seção batem com os arquivos que ela cita, inclusive as horas de `stat`. Nenhuma das 8 configurações aparece em
>   `c90` a `c92`, com controle positivo. `CONFERE=1` com a v4 dá 500 de 500. O `RAMOS_ADAPTA` faz o que a M279
>   descreve. A busca por vocabulário proibido, com controle positivo, não achou nada.
> - **Corrigido.** A M278 não dizia que a §90 rodou com outro pivô e outro timeout; o revisor rodou de novo c = 0 com
>   `PIVO=min` e deu o mesmo custo. Na M279, "passa de 30 de fato" virou "chega a 30 ou mais", com o alcance da v4 e o
>   que o `CONFERE` não exercita; o 30.4 da controle de 8 G(30,0.7) já era contado na v3. Na tabela, o 16 de 16 foi
>   separado em 9 forçados e 7 de escolha. Na M281, "metade dos vértices" virou "metade do tamanho", com o caso marginal
>   (30.6) e a faixa do teto que os dados sustentam. A M283 ganhou a faixa que não cobre, e a M284 a base de três
>   pontos. Na M285, "nenhuma regra com teto" virou "nem a v3 nem a v4". A M286 agora pesa os dois lados da escolha
>   entre v3 e v4, e os limites ganharam o que veio depois das rodadas (repetições, linhas do `juntar.js`).
> - **Só nota.** "A v4 é a v3 aqui" também quer dizer que o teste não discrimina a v4: nenhum dos 24 acionou a
>   recontagem decisiva.

## Próximo passo

- Corte automático (§92, §93): a perda que sobra é dos bits (M273), e o teto 30 não é dispensável (M281). Medir um
  critério que estime o custo das peças, em consultas e em tempo de enumeração (M284), contra a v3.
- Nos sorteados densos, o custo está no descascar de nível 2 (milhares de escadas). Medir se um teto mais barato
  por aresta (degrau só até r pequeno) basta ali, já que a busca comum gasta só 6486 a 49219 nós.
- Fechar o número do `Z:12:16:5` nas duas ordens (M215); rodando em 2026-11-24.
- Seguir o roteiro (`roteiro-2026-11-23.md`): referência congelada; próxima etapa é o consolidado da §26 à §80.
- A busca acha "tem" na maioria dos vértices de folga 0 e 1 das rodadas 2 em diante (M173). Medir em quantos deles o
  K_{m-1} achado usa vértices que morrem depois, o que diria se vale testar de novo só no fim.
- Nas rodadas 2 em diante, testar de novo só os vértices que perderam vizinho desde o último teste (M157). [hipotese]
  Nas junções quase todo vértice é vizinho de um morto, e o ganho pode ser pequeno; medir antes.
- Escada em largura também dentro do descascar (cada vizinhança), e medir contra a de 1 ordem por vizinhança.
- Tentar enganar o `ADAPTA` (M137): rótulos que põem na frente vértices em que as ordens extras não baixam o teto.
- Medir a variação do tempo da escada entre sessões (M136): rodar P:8:40:0.7:12 várias vezes, em horários diferentes.
- Baratear o passo m = ω (M117): no primeiro passo com vivos, rodar `temClique` antes de terminar o descascar.
- Subir P:t:40:0.7:12 para t = 9 e 10, e ver se a busca comum passa de 1 h (M114).
- Quando o guloso erra por 1 (M101), subir o alvo: rodar o descascar com alvo k+1 antes do núcleo.
- Baratear o teste "fecha K_{r+1}?" na montagem das peças (M86).
- Entender por que a escada leva 446214 ms em t=12 e 1315 ms em t=14: qual teto fecha e qual não.
- Procurar grafos em que a busca comum é ruim em toda ordem, e rodar a corrida neles.
- Conferir a M73: os 26 vivos são o clique plantado? E usar os vivos como dica para a busca comum.
- Medir a sensibilidade às regras de parada: FRAC = 0,4, 0,6, 0,8 e "sem ganho" = 1, 2, 3.
- Corrida (§19) com a escada no lugar do descascar antigo, contra a busca comum, na escala n = 88 a 220.
- Procurar uma família em que todo degrau barato falha: peças pequenas sem K_{r+1} que ainda somam muito mais que ω.
- Entender a M60: medir a junção de 8 Grötzsch com outras sementes de embaralhamento.
- Testar se o nível 3 (trincas de vértices) fecha a junção pura de 6 Grötzsch, e a que custo.
- Um teto que olhe o grafo inteiro em vez de peças, como o theta (já medido como fraco nas junções de C5). Medir na
  vizinhança de G(60, 0.7), onde a folga é de 1 a 3.
- Medir se o theta verdadeiro prova a junção perturbada (otimizador melhor).
