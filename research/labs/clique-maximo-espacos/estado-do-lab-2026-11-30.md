---
id: research.labs.clique-maximo-espacos.estado-do-lab-2026-11-30
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-30
atualizado_em: 2026-11-30
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# Estado do clique máximo em 2026-11-30: o que todas as conversas encontraram

**Autor intelectual:** Guilherme Farias Lima. Pedido dele em chat (2026-11-30): *"Integre os estudos recentes sobre o
problema do clique máximo. Temos várias conversas abordando o assunto de diferentes perspectivas. Preciso que faça o
consolidado das principais descobertas e o que podemos aprender com tudo isso."* O agente (arquiteto, em chat) leu as
notas do lab e as conversas listadas no §1 e juntou aqui.

**Estado:** exploratório. Esta página **não traz resultado novo** e não passou por `revisor-critico` nem por
`revisor-integrador` (`AGENTS.md` §2.5). Cada número aponta para a nota de origem, e lá estão o script e o comando.
As lições do §7 são `[juizo]`.

**Continua:** [[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-10.md]] (até 11-10) e
[[research/labs/clique-maximo-espacos/estado-do-lab-2026-11-24.md]] (`claims-certas` §26–§80). Aqui entra o que veio
depois (§81–§88, notas de 11-28 a 11-30, itens 21–31 da nota da aresta) e as conversas que ficaram fora do lab.

## 0. Em uma frase `[juizo]`

Todas as perspectivas (bits, primos, polinômios, linha de Pascal, índices, escada, andador, pedaços) chegaram à mesma
parede: **onde o grafo tem forma, há ganho grande; no grafo sorteado sem forma, de densidade média a alta, todas as
rotas ficam exponenciais**, e a engenharia publicada (CliSAT, structions de Krpan–Povh) está à frente do lab nessa
região.

## 1. As conversas e onde cada uma deixou o resultado

| perspectiva | conversas | onde está |
|---|---|---|
| a meta e a fronteira teórica | "Avanços matemáticos OpenAI", "Hipótese de Riemann" | `research/objetivos/OBJETIVOS.md`, Objetivo 7 e Notas 2–3 |
| primos, bits, fita e camadas | "torre clique", "Solução de clique máximo em grafos", "fita de bits", "4-cliques adjacencia", "K4 e lista de cliques" | `relatorio-2026-10-29`, `camada-de-bits`, `peneira-indice`, `quatro-cliques`, `algoritmo-em-construcao` |
| densidade, pior caso e regras | "Cliques máximos e densidade em grafos", "Zona cinzenta" | `claims-certas` §1–§25, `regras-de-exclusao`, `zona-intermediaria` |
| remoção de aresta e isomorfia | "Cliques em grafo por ordem de remoção", "Remoção de aresta com isomorfia", "Algoritmo de isomorfismo de grafos" | `remocao-ordem`, `remocao-de-aresta`, `fita-pascal-remocao` |
| grafos são polinômios (número por aresta, andador, misto) | "grafos são polinomios" 1, 2 e 3 | `aresta-pascal-vizinhanca` §1–§5z18, `polinomio-de-cliques-consolidado`, `forma-das-ausentes/` |
| escada, descida e literatura | as mesmas, mais as rodadas de `claims-certas` | `claims-certas` §26–§88, `literatura-krpan-povh`, `roteiro-2026-11-23` |
| linha de Pascal da aresta | "Linha de Pascal em grafo 7v" | `pascal-porcentagem-2026-11-28` §1–§17 |
| índice do clique pelas arestas | (mesmo bloco de 11-28 a 11-30) | `indice-por-arestas-2026-11-28` §1–§10 |
| dividir pela não-aresta | "Bron–Kerbosch" (fora do repositório, pasta temporária da sessão) | só na conversa; resumo no §3 abaixo |

## 2. A meta e o que a teoria diz

- **Objetivo 7** (texto do Guilherme): algoritmo polinomial para o clique máximo. A Nota 2 registra que isso é
  equivalente a P = NP, porque a decisão do clique é NP-completa (Karp 1972, `[NÃO LIDO — de memória]`).
- **O melhor que fontes externas declaram** é subexponencial, não polinomial: 2^{o(n)} condicional à refutação da ETH
  (OpenAI, Nota 2) e O(2^{δn}) para todo δ > 0 pelo Corolário 7 do paper da Anthropic (Nota 3, `[LIDO]`), que o próprio
  paper atribui a trabalho anterior. **Nenhuma das duas fontes foi verificada pelo projeto.**
- Consequência prática: medir "passos no pior caso" é o critério certo, mas nenhum resultado medido em grafos escolhidos
  pode, sozinho, falar sobre P vs NP.

## 3. O que está provado (vale para todo grafo)

| resultado | onde | precedência |
|---|---|---|
| **Identidade da aresta:** C(G) − C(G − uv) = x²·C(G[N(u) ∩ N(v)]) | `aresta-pascal-vizinhanca` §1 | Hoede & Li 1994, Cor. 3.6 `[LIDO]` |
| C(G) = I(complemento de G): clique em G = independente nas ausentes | `forma-das-ausentes` §1 | Hoede & Li 1994 `[LIDO]` |
| A ordem de Pascal existe **se e só se** G é cordal | `aresta-pascal-vizinhanca` §5l, §5z6 | corolário de Rose, Tarjan & Lueker 1976 |
| Cortes: pedaços de G → ω é o máximo; pedaços do complemento (junção) → ω é a soma; para toda partição, ω ≤ Σ ω(P_i) | `claims-certas` P12, §8 | conhecido |
| **Fatoração do número da aresta:** se o complemento de G[W] tem componentes W_i, C(G[W]) = Π C(G[W_i]) | `claims-certas` §83 | — |
| A inclusão-exclusão nas não-arestas distantes (R4) dá a linha de Pascal exata de cada aresta, e as "arestas quentes" (L_e[ω−2] > 0) dão exatamente os cliques máximos | `pascal-porcentagem` Prop. 2 e 3 | contas padrão `[NÃO LIDO]` |
| Sem K4, o custo da linha inteira (F22) menos o da LISTA é **T + comP − n** | `pascal-porcentagem` §17d | — |
| O índice do clique sai só da lista de arestas, com a posição d↓(v) de cada vértice; **nenhuma soma fixa por aresta** dá o índice denso (k ≥ 3, n − k ≥ 3) | `indice-por-arestas` §2, §4 | provável em Knuth TAOCP 7.2.1.3 `[NÃO LIDO]` |
| Dividir pela não-aresta (S − u, S − v) acha ω; pura custa até 2ⁿ − 1, com memória e poda fica perto de 3^(n/3) (Moon–Moser) | conversa "Bron–Kerbosch" | é a ideia do Bron–Kerbosch |

## 4. O que foi medido depois de 11-24

**Escada, struction e literatura (`claims-certas` §81–§82).**
- A struction de Krpan–Povh certifica ω sozinha em 43 dos 70 grafos, inclusive `Z:11:10:5` (5734582 consultas contra
  127719858276 descendo) e `Z:12:16:5` (ω = 24), M219.
- "Struction, senão a descida" tem pior caso 9457280031 nos 70: **0,0740** do pior caso congelado (M220).
- A literatura reimplementada (STD, SEL+X) com struction na frente fica mais de 13 vezes acima; sem struction, empata
  fica pelo menos 1,018 vezes acima da descida sozinha, porque bate no limite de 1,3e11 (M223–M225 e nota do revisor). A peça que derrubou o pior caso **é externa**.

**Etapa 4: o número da aresta vê a junção? (§83–§88).**
- A fatoração exata poupa muito em junções de peças pequenas e quase nada nas de peças sorteadas grandes (M231).
- ω por pedaços: pior caso 504637350 nos 70, 0,0534 do de struction + descida (§86).
- **Um adversário quebra o ganho:** tirar as mesmas 20 arestas, mas com vizinho comum no complemento, leva o pior caso a
  mais de 2e10 em 4 de 12 grafos (M244). Das "perdas" contra SEL+X, 4 de 6 eram só ordem dos rótulos (nota da §87).
- Aceitar até c vizinhos comuns no corte: c = 2 vê a junção com adversário nas peças de 40 e 50, mas c ≥ 1 explode nas
  peças G(30; 0,7). **Nenhum c serve a todas as famílias** (M249–M251).
- Ressalva que segue aberta: todos esses testes são de ω(V), com W = V, e não do número de uma aresta.

**Andador e misto contra a engenharia publicada (`aresta-pascal-vizinhanca` §5z15–§5z18).**
- Nos DIMACS, o misto não compete com CliSAT nem com open-mcs (§5z15).
- Sobre uma base forte (MCS e cota infra-cromática), o misto perde em custo em 12 de 14 grafos, e a melhor base ainda
  leva de 5,1 a 944,8 vezes o tempo do CliSAT (§5z16).
- O ganho que parecia do andador no san200_0.7_1 vem de **gêmeos locais**; a poda pelo irmão (IRM1) pega isso sem
  andador, mas em 13 grafos novos empata (média 1,006). **A linha do andador foi fechada** (§5z18).

**Linha de Pascal da aresta (`pascal-porcentagem`).**
- A regra de porcentagem original (R1) erra o total de cliques em 11–14% com n = 7 e 30–47% com n = 10; as correções
  R2 e R3 descem isso; a R4 é exata, mas tem até 2^{C(m,2)} termos por aresta (§4b, §5).
- A linha inteira (F19–F22) fica mais barata que a LISTA só quando há poucos triângulos (T + comP < n); com p = 0,3 e
  n ≥ 15 ela perde, porque paga cada triângulo em 3 arestas e a LISTA em 2 (§17).

**Índice do clique pelas arestas (`indice-por-arestas` §10).**
- Trocar o índice por lixo aleatório dá o **mesmo** ω, os mesmos passos e as mesmas consultas em 1000 de 1000 grafos.
  O índice nomeia o clique; não decide nada na busca.
- O que baixou custo foi a cota de cores e a **ordem dos vértices**: no san200_0.9_1 só a ordem leva o MCQ de 122255150
  para 419150 consultas.

**Dobra + índice + poda (`peneira-indice`, 11-28).** Funciona e a poda corta muito (máximo de 37945295 para 8532 passos
em n = 26), mas perde do BK com pivô e cores (2347), e ler a cadeia de bits custa até 2ⁿ palavras.

## 5. O que caiu (não repetir), somando os três consolidados

- Primos-mod, peneira de 2ⁿ bits, meio a meio para ω, blocos da ETH num corte fixo (`lab.md`, "Técnicas descartadas").
- As 25 regras X1–X25 de [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]].
- Números só de passeios ou espectro: Shrikhande e a torre 4×4 têm os mesmos e ω diferente (C-112).
- Nós e relógio como régua; `MATA`; corrida das duas ordens como cura (estado de 11-24 §5).
- **Novos desde 11-24:**
  - o índice do clique (qualquer forma) como acelerador da busca; o memo por índice tem 0 acertos por construção;
  - a cadeia de bits como caminho para ω (serve de mapa, não de atalho);
  - R1–R3 para achar ω (deixam valores quebrados);
  - IRM1 e o andador como ganho geral (só servem aos san);
  - um corte fixo de c vizinhos comuns para todas as famílias.

## 6. A melhor ferramenta de hoje

Para ω exato, na régua de consultas e nos 70 grafos do lab: **struction de Krpan–Povh, depois a descida congelada da
§75** (M220). Para grafos com forma: a cadeia de `forma-das-ausentes` §3 (partir G, partir o complemento, descascar,
eliminar com largura pequena). Para DIMACS e grafos gerais: os resolvedores publicados (CliSAT) estão muito à frente.

## 7. O que podemos aprender `[juizo]`

1. **Reescrever o grafo não muda o custo.** Primos, bits, índices, polinômios e linhas de Pascal guardam a mesma
   informação com outro nome. O índice com lixo no lugar dá o mesmo custo (1000/1000). Só há ganho quando a informação
   entra numa **decisão**: uma cota, uma ordem de visita ou uma poda.
2. **O número por aresta é exato, mas devolve o mesmo problema.** Ele guarda o polinômio da vizinhança comum, então
   lê-lo é resolver clique num grafo menor (§5n da nota da aresta). A versão exata (R4) é inclusão-exclusão exponencial;
   as aproximadas erram justamente no topo, onde está ω.
3. **A dificuldade tem forma conhecida.** Onde há partição, junção, cordalidade ou largura pequena das ausentes, o
   problema cai muito. A parede é sempre a mesma: grafo sorteado sem forma, densidade média a alta. A pergunta útil é
   "que estrutura um método vê", não "qual codificação é mais esperta".
4. **Pior caso medido num conjunto escolhido não é pior caso.** Trocar a semente achou grafos 6,228 vezes piores
   (M204); arrumar as mesmas 20 arestas desmontou o ganho por pedaços (M244); a poda pelo irmão só servia aos san. Cada
   ajuste fino corre o risco de ser sobreajuste ao conjunto de teste.
5. **A régua decide o resultado.** Nós e relógio chegaram a trocar o sinal de comparações (M192). A ordem dos rótulos,
   sozinha, explica várias "vitórias" e "derrotas" (M247; MCQ 122M → 419k). Comparar sempre na mesma ordem e em
   consultas de aresta.
6. **Muito do que parecia novo já existia.** A identidade da aresta (Hoede & Li, 1994), cordal ⇔ Pascal (Rose–Tarjan–
   Lueker, 1976), a escada que desce do teto (Krpan–Povh, 2026), dividir pela não-aresta (Bron–Kerbosch). Levantar a
   precedência **antes** de construir economiza semanas.
7. **A engenharia publicada está muito à frente.** Competir em constante contra CliSAT não é onde o lab contribui. O que
   o lab tem de próprio é a régua de pior caso por consultas e a pergunta sobre estrutura vista pelo número por aresta.
8. **A revisão adversarial pagou.** Ela pegou células de grafos diferentes comparadas (§88), "ganho fora do san" que não
   existia (§5z18), a ordem dos rótulos disfarçada de perda (§87) e o índice que não decidia nada (§10 do índice).
9. **Sobre a meta:** um algoritmo polinomial seria P = NP. O que este trabalho mostra é um mapa de onde cada método
   ganha e por quê, e isso tem valor mesmo sem chegar ao polinomial.

## 8. O que está aberto

1. ~~**Etapa 4 com o número de uma aresta** (W = N(u) ∩ N(v)), e não W = V.~~ Feito no mesmo dia, na §89 de
   `claims-certas`: a aresta vê a junção quase como W = V, e achar ω pelas arestas custa mais que por W = V em 65 de 65
   comparáveis. O ganho mora no critério de corte (item 2), não na escala.
2. ~~**Um critério de corte que dependa do grafo**, por exemplo pela fração de ausências com até c vizinhos comuns
   (M251, nota do revisor).~~ Feito no mesmo dia, na §90 de `claims-certas`: escolher c pelos bits da §84 erra nas
   peças G(30,0.7); com um teto de ramos, acaba nos 70 e em 17 dos 18, igual ao melhor c fixo em 68 de 70 e 16 de 17.
   O teto foi ajustado nos mesmos grafos. Fora da amostra (§91, 2026-12-01, 48 grafos novos em que o melhor c é 1 ou 2
   em 42), a v2 acaba nos 48. O erro vem da cota de Moon–Moser na estimativa de ramos, não da poda. Corrigido pela §92
   (`c92/r91.txt`): a morte de c = 1 nos triângulos de 5 G(30,0.7) era do pivô do Bron–Kerbosch de maximais (OP-1046),
   e com ela a v2 fica no melhor c fixo em 44, com maior perda 1239.3356 e pior caso acima do oráculo. Na §92 a
   premissa do freio novo (OP-1045) caiu. A v3, que mantém o teto 30 e só conta exato, acaba em todos os 46 (dos 48
   grafos novos) em que algum c fixo acaba, fica no melhor c fixo em 44 e nunca custa mais que a v2; o critério de
   morte da OP-1045 é ambíguo num grafo (M277). O que sobra: os bits erram (perda máxima 30.0302), e o teto 30 é frouxo em
   tempo (na M275, 2^28.21 ramos levaram 1825717 ms com 231252 consultas).
   Na §93 (2026-12-02, 24 grafos novos escolhidos onde o teto morde), o teto se mostrou necessário neste conjunto: sem ele a regra (maior bits)
   escolhe outro c em 11 e, em 4, um c com 2^30.6 a 2^35.7 ramos contados que não acaba nem com 2700 s, onde a v3
   acaba (M281). A v4 (recontar até 2^22 o componente que parou em 2^20) conserta dois grafos da §90, mas não mudou
   nenhuma escolha nos 24, e a estimativa dela levou de 158513 a 247855 ms na amostra; fica a v3 ([juizo], discutível:
   a v4 não perdeu em nenhum). Os dados põem o teto necessário entre 27.28 e 30.6, só quanto a acabar.
3. **Struction + descida contra o adversário** da §87: não foi medido.
4. O número do `Z:12:16:5` na descida (M215).
5. **Mudar a rede, não só juntar estados** (estado de 11-10 §8.1): a única porta que o posto do corte fixo deixou.
6. Correção de segunda ordem (Bonferroni) para a R3 (`pascal-porcentagem` §6), e um método que conte vários triângulos
   por passo no esparso (§17f).
7. Leituras de precedência pendentes: Knuth TAOCP 7.2.1.3 (índice), Sariyüce et al. (critério "superada" do `lab.md`),
   o código dos autores para SEL+X (X14).

**Sugestão de foco `[juizo]`:** parar os ajustes de engenharia e escolher entre (a) o item 1, que é a pergunta própria do
lab, e (b) caracterizar famílias de grafos em que o número por aresta dá ω em tempo polinomial, que é o que os
resultados provados do §3 já apontam (cordais, junções, largura pequena das ausentes).
