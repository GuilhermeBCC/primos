---
id: research.labs.clique-maximo-espacos.eth-tensores-2026-11-08
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-11-08
atualizado_em: 2026-11-08
tipo_enunciado: hipotese_experimental
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# As refutações anunciadas da ETH e o número da aresta

**Autor intelectual:** Guilherme Farias Lima. Pedido dele: "a OpenAI divulgou o algoritmo que quebra a ETH,
procure por ele, analise o que podemos usar aqui". Contexto: o §5f de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] tinha usado a ETH como premissa
de um argumento condicional. O agente (arquiteto, em chat) buscou, leu e analisou.

**Estado:** exploratório, sem parecer de `revisor-critico` nem de `revisor-integrador` (`AGENTS.md` §2.5). Os
resultados externos são **anúncios não verificados por terceiros**, e aqui nada deles foi conferido.

## 1. O que existe, e a profundidade da leitura

| fonte | o que afirma | leitura |
|---|---|---|
| Claude (Anthropic), "A 2^o(n) Time Algorithm for 3-SAT", hexagon:2610.00577v1, datado de 2026-10-26 | #k-SAT em 2^O(min{k² n log log n / √log n, k m / √log m}); refuta ETH e SETH; Lean 4 | [LIDO — pp. 1–10: resumo, §1, §2.1–§2.5; §3–§8 e apêndices não lidos] |
| README `anthropics/formal-math/eth` | esboço: contração de redes de tensores no grafo completo, desigualdade recursiva, grade, troca de diagonais | [LIDO — README, via resumo da ferramenta WebFetch] |
| OpenAI, "The Exponential Time Hypothesis Is False" (alphaxiv 2610) | contagem de k-CNF em 2^(n/(log n)^(1/2+o(1))), determinístico, espaço polinomial | [NÃO LIDO — só o que dizem a nota abaixo e notícias] |
| Dias & Lima, "Limits and Constants of OpenAI's Claimed ETH Refutation", arXiv:2611.00517v1 | o resultado da OpenAI é assintótico; sem ganho certificado para nenhuma fórmula que caiba no mundo (n ≈ 10^32 a 10^3517, conforme a constante) | [LIDO — caracteres 0 a 100000 de 133248, via resumo da ferramenta WebFetch] |

Situação: Impagliazzo, Paturi e Williams estão organizando uma revisão independente; nenhum veredito encontrado
[relato: notícias da busca de 2026-11-08, NÃO LIDAS no original].

## 2. A ideia central (Anthropic, pp. 4–10)

- **Contar é somar produtos numa rede** (§2.1): cada nó tem um peso W (que pode ser qualquer inteiro, inclusive
  negativo), cada ligação testa se duas cópias de bits concordam, e a contagem é a soma, sobre todas as escolhas,
  do produto dos pesos e testes.
- **Cortar custa os bits que cruzam o corte** (§2.2): fixam-se esses bits e cada metade se resolve separada.
  Em grafo expansor, todo corte equilibrado cruza Ω(n) bits, e cortar sozinho dá só 2^Ω(n).
- **O truque novo é a identidade dos oito quadrados** (§2.4, Lema, Eq. 12): para cadeias x, y, u, v de 3 bits,
  2·[x = v][y = u] = [x ⊕ y ⊕ u ⊕ v = 0]·(σ(x,y)σ(v,u) + σ(x,u)σ(v,y)). São **as duas diagonais de um
  retângulo** (4 nós) reescritas como soma de 2 termos. Em cada termo, o corte entre as linhas é cruzado por 3
  bits em vez de 6 (Figura 2).
- **Recursão** (§2.3): pôr os nós numa grade, aplicar a identidade em todo retângulo, juntar linhas ou colunas, e
  rebalancear. O expoente cai por um fator fixo a cada nível, e tende a 0.
- **Consequências declaradas** (p. 2): conjunto independente, **clique**, cobertura de vértices e conjunto
  dominante em O(2^δn) para todo δ > 0.
- **Na prática, nada** (p. 2): com m = 5n cláusulas, só ganha da força bruta para n > 10^10000. Pela cota só em
  n, para n > 10^(10^8). "Our result says nothing about solving formulas in practice."

## 3. O que podemos usar aqui

**3.1 O número da aresta é um tensor, e a combinação é contração** [juizo]. No §1 de
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]], as cliques de G são as escolhas que
respeitam "u e v não entram juntos" para cada aresta tirada. Na linguagem do §2.1 do artigo:

- cada vértice tem peso W(0) = 1, W(1) = x;
- cada aresta tirada é uma matriz 2 × 2 [[1, 1], [1, 0]];
- a soma dos produtos é o polinômio de cliques C(G).

Os nossos achados viram casos dessa linguagem:

- **linha de Pascal**: sem arestas tiradas, a rede se desfaz e dá (1 + x)^n;
- **diagrama em camadas** ([[research/labs/clique-maximo-espacos/numero-por-aresta-diagrama-2026-11-08.md]]):
  contração ao longo de uma ordem fixa, com custo 2^(bits no corte), que é o s_i da proposição de largura;
- **janela** (§5f): quantas arestas uma contração junta de uma vez.

A "multiplicação que respeita a posição das arestas", pedida no início do dia, é a contração de uma rede de
tensores. O artigo permite W qualquer inteiro (§2.1). Contar por tamanho pede pesos x: avaliar em x = 0..n e
interpolar dá a lista inteira [juizo, não conferido no corpo do artigo].

**3.2 O retângulo do artigo é o quadrado que nos trava** [hipotese]. No §5c/§5d, o obstáculo é sempre o mesmo:
duas diagonais de um 4-conjunto (u–a–v–b), e a que sai depois vê a outra já tirada. No artigo, o passo que
derruba o expoente age **exatamente nas duas diagonais de um retângulo de 4 nós**: troca o par de testes por uma
soma de dois termos com sinal e uma paridade nos 4 cantos. A coincidência sugere que o nosso travamento é o mesmo
ponto em que a contagem é cara, e que a saída é **deixar o número do passo ter sinal e paridade**, em vez de exigir
linha de Pascal. Não foi testado.

**3.3 O argumento do §5f perde a premissa.** Ali, "se a ETH vale, a janela de pior caso não é O(log n) ou a ordem
é difícil". Se a refutação se confirmar, a premissa cai e o argumento não diz nada. Se não se confirmar, ele
continua de pé. Enquanto não há veredito, o argumento fica suspenso.

**3.4 O que não usar.** O algoritmo como algoritmo: as constantes põem o ganho além de qualquer grafo que caiba
no mundo (p. 2; Dias & Lima). Nada aqui melhora a busca nas escalas que o lab mede.

## 3b. Teste da identidade com 1, 2 e 3 bits

Pedido do Guilherme ("Sim, testa"). `node experimentos/identidade-quadrados.js`, busca exaustiva de σ:

- λ = 1: `8` das `16` funções σ satisfazem a identidade;
- λ = 2: `256` das `65536`;
- λ = 3: o σ do artigo satisfaz a identidade nas 4096 escolhas (`true`).

O ganho líquido por retângulo é 2^(2λ) / (2·2^λ): `1` com λ = 1, `2` com λ = 2, `4` com λ = 3. **Com 1 bit por
vértice, a identidade existe e não ganha nada.** Para ela render, é preciso juntar vértices em blocos de 2 ou 3
bits.

O lado "deixar o número ter sinal" foi testado direto no número da aresta, sem a identidade: ver
[[research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md]] §5g. Lá, a soma com sinal do
quadrado travado colapsa num produto Π(1 + s_i x), e isso destrava quase todos os grafos pequenos.

## 4. Próximos passos sugeridos

1. Testar a identidade com 1 bit por vértice (a nossa escala): existe uma versão "dois quadrados" para cadeias de
   1 bit? Se existir, medir se reescrever os quadrados travados do §5c reduz a largura do diagrama.
2. Ler o §4 e o Apêndice F (prova da identidade) e o Apêndice D (cota só em n, com esparsificação), para conferir
   o caso 2-CNF denso, que é o nosso (até n²/2 cláusulas).
3. Acompanhar o veredito da revisão de Impagliazzo, Paturi e Williams antes de citar qualquer consequência.
