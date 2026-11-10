---
id: research.labs.clique-maximo-espacos.estado-do-lab-2026-11-10
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-10
atualizado_em: 2026-11-10
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Estado do lab de clique máximo em 2026-11-10: o consolidado

**Autor intelectual:** Guilherme Farias Lima. Ele pediu um consolidado de tudo que o lab fez até agora, para ler o
estado de uma vez. O agente (arquiteto, em chat) leu as notas e juntou aqui.

**Estado:** exploratório. Nada no lab passou por `revisor-critico` nem por `revisor-integrador` (`AGENTS.md`
§2.5). Este documento não traz resultado novo. Cada número aponta para a nota de onde saiu, e lá estão o script e o
comando.

**Como ler:** a §1 diz qual é a pergunta. A §2 é o mapa das notas. Da §3 à §6 estão o que se sabe, o que se mediu,
o que caiu e a melhor ferramenta de hoje. A §7 mostra onde está a parede, e a §8 o que está aberto.

## 1. A pergunta e as regras do jogo

- **Objeto:** achar ω(G), o tamanho do maior clique, olhando o grafo por camadas: vértices, arestas, triângulos e
  assim por diante. Ver [[research/labs/clique-maximo-espacos/lab.md]].
- **Critério do Guilherme:** vale o **pior caso**, contado em passos, e toda aresta conta, presente ou ausente. O
  relógio só serve de pista.
- **Linha do lab desde 2026-11-08:** é o **número por aresta**, ou polinômio de cliques. Outras técnicas entram
  como ferramenta, não como substitutas.
- **Meta declarada pelo Guilherme:** chegar a um algoritmo polinomial. Honestidade [juizo]: que o clique é
  NP-difícil é teorema (Karp, L1 de `claims-certas`, `[NÃO LIDO — de memória]`). O que está em aberto é P vs NP. Um
  algoritmo polinomial para ω seria P = NP.

## 2. Mapa das notas, por fase

| fase | notas | o que deixou |
|---|---|---|
| 29/out: primos, bits e níveis | `relatorio-2026-10-29`, `primos-vs-bits`, `cliques-por-tamanho`, `comparacao-niveis`, `hipoteses-niveis`, `arestas-ausentes`, `binomio-corrigido`, `binomio-paley` | primos aqui são só conjuntos; a escada de níveis termina em força bruta; o binômio corrigido pelas ausentes |
| 1–2/nov: peneiras e camadas | `relatorio` §10–§23, `camada-de-bits`, `aresta-primo-triangulo`, `triangulo-uma-conta`, `regras-de-exclusao` | 25 regras do que não fazer (X1–X25); a peneira de 2^n morre perto de 30 vértices |
| 3–5/nov: certezas e cerco | `claims-certas` (§1–§25), `pecas-operacoes`, `peneira-indice`, `motzkin-straus-ordem`, `quatro-cliques`, `algoritmo-em-construcao`, `agrupamento`, `razoes`, `exemplo-6v`, `remocao-de-aresta` | a dificuldade tem forma: buracos ímpares e "defeitos pequenos que somam"; regra das peças |
| 7–8/nov: remoção e literatura | `zona-intermediaria`, `remocao-ordem`, `literatura`, `meio-a-meio`, `eth-tensores`, `numero-por-aresta-diagrama` | a referência a bater é o BBMC/SEL+X da literatura; o meio a meio perde para achar só ω |
| 8–10/nov: número por aresta | `aresta-pascal-vizinhanca` (§1–§5s), `fita-pascal-remocao`, `polinomio-de-cliques-consolidado` | a identidade da aresta; o andador; o misto andador + cores |
| 10/nov: forma das ausentes | `forma-das-ausentes/forma-das-ausentes-2026-11-10` (§1–§6) | a cadeia para ω; o posto do corte; os claims de fora |

Todos os caminhos estão em `research/labs/clique-maximo-espacos/`.

## 3. O que está provado (vale para todo grafo)

- **A identidade da aresta.** C(G) − C(G − uv) = x²·C(G[N(u)∩N(v)]). O número que a aresta guarda é o polinômio da
  vizinhança comum dela. Prova no §1 de [[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]].
  **Precedência:** é o claim C-080 do REGISTRY legado, de 22/mai (§6 de forma-das-ausentes).
- **Em grafo cordal, o número vira uma linha de Pascal** (§2 da mesma nota).
- **Piso do número da aresta:** ruins ≥ τ dos buracos ≥ M − α(Γ) (forma-das-ausentes §7, acréscimo do mesmo dia).
  O τ é exato em todos os grafos até 6 vértices e cai num grafo "crítico" de 8 vértices (τ 2, mínimo 3).
- **Ordem de Pascal ⟹ cordal** (o "só se", §5l da nota da aresta).
- **Componentes de G somam** no mínimo de arestas ruins e no piso (§5m). A **junção não soma**.
- **Os dois cortes de ω:**
  - G partido em pedaços: ω é o máximo dos pedaços;
  - complemento partido (junção): ω é a soma dos pedaços (P12 de `claims-certas`).
- **Regra das peças:** para qualquer partição, ω(G) ≤ Σ ω(P_i) (`claims-certas` §8).
- **Clique em G = conjunto independente nas ausentes H.** C(G) = I(H). É por isso que a forma de H (árvore,
  ciclo, largura) manda no custo (forma-das-ausentes §1–§3).
- **Polinômio ↔ grafo:** o dicionário está em
  [[research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md]] §1–§3. Ali estão o que o
  polinômio recupera (arestas, ω, triângulos) e o que não recupera.

## 4. O que foi medido (com o escopo junto)

- **A cadeia para ω** (forma-das-ausentes §3): partir G, partir H, descascar folhas, eliminar quando a largura é
  pequena e, senão, ramificar.
  - Confere com o Bron-Kerbosch em 1500/1500 grafos.
  - Em G(80; 0,9): 403,7 folhas contra 3273847,3 chamadas do Bron-Kerbosch.
  - Resolve as famílias difíceis do repo (as junções perturbadas, M14/M47) em milissegundos, com ω = 18 e ω = 20.
  - Ressalva: nessas famílias o guloso já achava o valor certo, e o teto se deduzia.
- **O misto** (§5s de aresta-pascal) faz duas coisas: ramifica com cores por fora e, quando as ausentes ficam
  finas, chama o andador.
  - Ganha muito na união "junção de C5 + pedaço sem forma".
  - Perde até 1,70 vezes no Paley P_109.
- **Juntar estados iguais baixa o expoente, mas ele continua exponencial** (forma-das-ausentes §4). Em p = 0,9, cai
  de 0,535 para 0,326 por vértice; de 20 a 50 vértices, fica em 0,296.
- **Juntar estados parecidos com sinal só ganha uma constante.** O posto, que é o máximo que esse truque consegue,
  fica no máximo 0,43 bit abaixo dos estados distintos (forma-das-ausentes §5).
- **A literatura ainda ganha em grafo aleatório.** O SEL+X é o melhor dos 6 métodos em todas as linhas de
  n = 100..300 (`literatura` §6).
- **A forma da dificuldade em grafos pequenos.** Até 7 vértices, todo grafo em que as cores falham tem um buraco
  ímpar induzido. Os casos difíceis maiores são **muitos defeitos pequenos somados** (`claims-certas` §7, M12–M13).

## 5. O que caiu (não repetir)

- **Primos-mod, peneira de 2^n bits e meio a meio para achar só ω.** Estão em "Técnicas descartadas" do `lab.md`.
  O meio a meio perde até 48,60 vezes em G(56; 0,9).
- **As 25 regras X1–X25** de [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]. Por exemplo: trocar
  só a codificação não ajuda (X1), um teste E não responde um OU (X4), e vencer em grafo fácil não vale (X13).
- **Um número por camada, feito de somas ou de XOR,** responde "todos?" e não "existe?" (`claims-certas` P9).
- **Números feitos só de passeios** (A, A², …, o espectro) não decidem ω. O Shrikhande e a torre 4×4 têm os mesmos
  passeios e ω diferente, 3 e 4 (forma-das-ausentes §6, C-112).
- **I8 não é completo.** Há um contraexemplo 4-regular com n = 12 (`fita-pascal-remocao` §8).
- **Os truques do artigo da ETH, num corte fixo,** não mudam o expoente (forma-das-ausentes §5). O ganho do artigo
  vem de mudar a rede, e só aparece em n gigante (`eth-tensores` §2).

## 6. A melhor ferramenta de hoje

Para ω, a melhor é a **cadeia de forma-das-ausentes §3**, junto com o **misto do §5s**. Ela resolve sem esforço:

- tudo que se parte (em G ou no complemento);
- tudo cujas ausentes têm forma: árvore, ciclo ou largura pequena;
- as junções perturbadas de C5 e de Grötzsch.

O que sobra para ela é ramificar.

## 7. Onde está a parede `[juizo]`

**A parede é o grafo aleatório sem forma, densidade média a alta.** Ali:

- as ausentes não se partem e não têm largura pequena (em G(40; 0,5) a largura passa de 20, forma-das-ausentes §2);
- juntar estados ajuda no expoente, mas ele fica positivo (§4);
- o posto de um corte fixo não deixa ganhar mais que uma constante (§5);
- os claims de fora do lab não trazem corte nem ordem nova (§6).

Todas as rotas medidas para provar o "não existe K_{ω+1}" têm um pior caso que cresce: totais, cores, descascar,
simetria, theta, estados e posto (`claims-certas` §6).

## 8. O que está aberto

1. **Mudar a rede, e não só juntar estados.** É a única porta que o §5 deixou: blocos de vértices e somas com
   termos de cortes diferentes, como no artigo da ETH. Se existe uma versão que ganhe em n pequeno, não foi testado.
2. ~~Critério de troca do misto~~: feito por outra sessão no §5t da nota da aresta (corrida por orçamento).
3. **Peças sem triângulo e sem K4, achadas sozinhas** (`claims-certas` §23–§25). Hoje as peças vêm de saber como o
   grafo foi montado.
4. **Parte 2 do algoritmo em construção:** relacionar as ligações que sobraram dos 4-cliques
   ([[research/labs/clique-maximo-espacos/algoritmo-em-construcao.md]]).
5. **A lista aberta do polinômio** (consolidado de 11-09 §7): a precedência da fórmula de todo k (`OP-972`), os
   gêmeos de junção e I9.
6. ~~O "só se" do §2 de aresta-pascal~~: já provado no §5l (o item 1 do §6 de lá não estava riscado). Fica o termo exato
   das ruins, que nem M − α(Γ) nem τ dos buracos dão (forma-das-ausentes §7).
