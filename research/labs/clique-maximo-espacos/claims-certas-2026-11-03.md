---
id: research.labs.clique-maximo-espacos.claims-certas-2026-11-03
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
- **L2.** Aproximar ω dentro de n^(1−ε) é NP-difícil (Håstad; Zuckerman) `[NÃO LIDO — de memória]`.
- **L3.** Os algoritmos exatos conhecidos são exponenciais com base menor que 2 (Tarjan–Trojanowski, Robson)
  `[NÃO LIDO]`. Sob a hipótese ETH, não existe 2^(o(n)) `[NÃO LIDO]`. Regra X15.
- **L4.** Uma prova curta do "não" para todo grafo daria NP = coNP `[relato: definição de coNP, de memória]`.
- **L5.** Com k fixo, K_k se acha em cerca de n^(ωk/3) pela multiplicação de matrizes (Nešetřil–Poljak), onde ω
  é o expoente da multiplicação `[NÃO LIDO]`. Relatório §34 e §35.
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

## Próximo passo

Cercar o problema procurando padrões, a partir destas claims.
