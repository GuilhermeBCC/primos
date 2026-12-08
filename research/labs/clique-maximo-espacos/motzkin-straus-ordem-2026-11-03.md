---
id: research.labs.clique-maximo-espacos.motzkin-straus-ordem-2026-11-03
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

# Densidade como ordem: Motzkin–Straus guiando a MCQ

**Autor intelectual:** Guilherme Farias Lima. A ideia é dele: "encontrar o clique máximo é como medir uma
densidade; o local de maior densidade esconde o maior clique". O agente (arquiteto, em chat) ligou a ideia a
Motzkin–Straus, escreveu o script, rodou e registrou.

**Estado:** exploratório. Não passou por `revisor-critico` nem por `revisor-integrador` (`AGENTS.md` §2.5).

## Precedência interna (lida antes de escrever)

- [[research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md]], seção "Algum modo olha o grafo inteiro de
  uma vez?": o lab já mediu o replicador partindo do centro como **resposta** (`experimentos/grafo-inteiro.js`).
  Ele acertou ω em 8 de 11 grafos, e só 5 desses acertos estavam certificados. O que é novo aqui: usar o
  replicador como **ordem** e **piso** de uma busca exata, e medir no pior caso.
- [[research/labs/clique-maximo-espacos/regras-de-exclusao.md]]: o placar é o número de passos no PIOR caso
  (X13, X23), sem escolher o método por família (X22).

## A ideia

Motzkin–Straus diz que o máximo de xᵀAx, com x ≥ 0 e soma 1, vale 1 − 1/ω `[NÃO LIDO — de memória]`. O motor da
prova são as arestas **ausentes**: entre dois vértices não ligados, mover peso de um para o outro muda a nota em
linha reta, e então dá para esvaziar um dos lados sem perder nota. É o modo B (apagar pelas arestas ausentes) de
`camada-de-bits-2026-11-02.md`, só que em versão contínua `[juízo]`.

A dinâmica do replicador, x ← x∘(Ax)/(xᵀAx), partindo do centro, sobe até um máximo **local**. A "areia" final x
dá uma nota para cada vértice. A hipótese testada: ordenar os vértices por essa nota, e usar como piso o clique
guloso nessa ordem, baixa o pior caso da MCQ.

## Medição

Script: `node experimentos/motzkin-straus-ordem.js 6`. O passo elementar é o mesmo de `pior-caso-passos.js`:
uma operação sobre um conjunto X custa |X|. O replicador é cobrado por volta: ler N(i) de cada vértice (2m) e
normalizar (n).

Métodos, todos MCQ (cores gulosas, poda tamanho + cor ≤ recorde):

| método | ordem | piso | custo extra cobrado |
|---|---|---|---|
| MCQ | rótulos do jeito que vêm | 0 | nenhum |
| grau | grau decrescente | clique guloso na ordem | contar os graus |
| MS | areia do replicador até parar (teto de voltas: `T = 500` em `replicador()` no script) | clique guloso na ordem | todas as voltas |
| MS-2, MS-4, MS-8 | areia depois de 2, 4 e 8 voltas | clique guloso na ordem | as voltas feitas |
| MS-sem-custo | igual ao MS | igual ao MS | **nenhum** (oráculo, só para isolar a ordem) |

Saída (2026-11-03):

```
(1) pior caso EXATO, todos os grafos rotulados de n = 3..6; célula = maior número de passos (ω, nós)
n | MCQ                    | grau                   | MS                     | MS-2                   | MS-4                   | MS-8                   | MS-sem-custo
3 | 31 (ω=3, 4 nós)        | 30 (ω=3, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 36 (ω=2, 1 nós)        | 24 (ω=3, 1 nós)
4 | 54 (ω=4, 5 nós)        | 48 (ω=4, 1 nós)        | 5028 (ω=2, 1 nós)      | 62 (ω=3, 1 nós)        | 90 (ω=3, 1 nós)        | 146 (ω=3, 1 nós)       | 36 (ω=4, 1 nós)
5 | 85 (ω=5, 6 nós)        | 70 (ω=5, 1 nós)        | 9542 (ω=3, 1 nós)      | 94 (ω=4, 1 nós)        | 140 (ω=4, 1 nós)       | 232 (ω=4, 1 nós)       | 50 (ω=2, 2 nós)
6 | 125 (ω=6, 7 nós)       | 111 (ω=4, 5 nós)       | 15058 (ω=4, 1 nós)     | 132 (ω=5, 1 nós)       | 200 (ω=5, 1 nós)       | 336 (ω=5, 1 nós)       | 73 (ω=2, 3 nós)

(2) busca adversarial (limite de BAIXO do pior caso): 4 partidas × 1500 trocas de aresta por método; célula = passos (ω, nós)
n  | MCQ                      | grau                     | MS                       | MS-2                     | MS-4                     | MS-8                     | MS-sem-custo
10 | 482 (ω=5, 17 nós)        | 266 (ω=4, 7 nós)         | 47142 (ω=8, 1 nós)       | 420 (ω=6, 8 nós)         | 618 (ω=5, 6 nós)         | 932 (ω=9, 1 nós)         | 209 (ω=6, 3 nós)
14 | 2790 (ω=7, 96 nós)       | 756 (ω=8, 16 nós)        | 95258 (ω=12, 1 nós)      | 1032 (ω=11, 12 nós)      | 1174 (ω=7, 15 nós)       | 1999 (ω=10, 11 nós)      | 585 (ω=6, 14 nós)
18 | 5688 (ω=9, 94 nós)       | 2725 (ω=8, 47 nós)       | 159406 (ω=16, 1 nós)     | 1901 (ω=13, 16 nós)      | 2386 (ω=13, 15 nós)      | 3036 (ω=7, 23 nós)       | 981 (ω=6, 21 nós)

CONFERENCIA | ω de todos os métodos = força bruta em 33948 grafos, 0 divergência(s)
```

## Leitura

1. **O replicador completo morre pelo custo.** Até ele parar, gasta de 5028 passos (n = 4) a 159406 (n = 18),
   e isso é de dez a cem vezes o pior caso inteiro da MCQ no mesmo n.
2. **A ordem que ele dá é boa.** O MS-sem-custo teve o menor pior caso em toda linha das duas tabelas. Mas ele
   é um oráculo: não é candidato, só mostra que a informação da areia vale alguma coisa.
3. **As versões baratas não batem o grau.** No exaustivo, MS-2 perde para o grau em n = 4, 5 e 6. Na busca
   adversarial, ganha em n = 18 (1901 contra 2725) e perde em n = 10 e 14. Mais voltas pioram: o custo cresce
   mais rápido que o ganho de ordem.
4. **Por que a ordem por grau já é Motzkin–Straus com uma volta** `[juízo; conta de uma linha]`: no centro,
   x = 1/n, então (Ax)_i = grau(i)/n e a primeira volta ordena pelo grau. O que o MCQ-por-grau faz é a
   primeira volta do replicador. As voltas seguintes custam 2m + n cada.

## Ressalvas

- A busca adversarial é ruidosa. Numa primeira rodada do mesmo script, antes de entrarem as colunas MS-2, MS-4 e
  MS-8 (que mudam a sequência aleatória), a MCQ deu 14555 passos em n = 18, contra 5688 nesta. Ela dá só um
  limite de baixo, e cada método foi atacado em grafos diferentes. O exaustivo (n ≤ 6) é a única parte exata.
- O exaustivo vai só até n = 6, onde quase todo método resolve em 1 a 7 nós. É pequeno demais para mostrar
  crescimento.
- O clique guloso que serve de piso entra nos métodos "grau" e "MS", mas não na MCQ pura. Parte do ganho de
  "grau" sobre MCQ vem desse piso, e não só da ordem.
- Os enunciados de Motzkin–Straus e do replicador são de memória `[NÃO LIDO]`.

## Conclusão (juízo)

A densidade de Motzkin–Straus **aponta** bem para o clique: a ordem que ela dá é a melhor medida aqui. Mas
calcular essa densidade custa mais que a busca que ela poupa. Isso repete a lição da regra X11 ("não gastar mais
conferindo do que a busca economiza") e a do espectro em `camada-de-bits-2026-11-02.md`.

**Pergunta que sobra** `[hipótese]`: existe uma conta tão barata quanto o grau (uma leitura de cada N(i)) que
chegue perto da ordem do MS-sem-custo? O teste está pronto: é só acrescentar uma linha a `METODOS` no script.

## Ordens baratas (acréscimo de 2026-11-03)

**Pedido do Guilherme:** procurar uma conta tão barata quanto o grau que chegue perto da ordem do MS-sem-custo.
Três candidatas entraram no script, todas com o mesmo piso (clique guloso na ordem) e o custo cobrado:

| ordem | nota de cada vértice | custo cobrado |
|---|---|---|
| vizinhos | grau, com desempate pela soma dos graus dos vizinhos | 2m + 2m |
| nucleo | quem sai por último ao descascar sempre o vértice de menor grau (ordem de degeneração) | por retirada: \|R\| + \|N(v) ∩ R\| |
| triangulos | número de triângulos que passam pelo vértice | Σ_v Σ_{u∈N(v)} \|N(v)\| |

Como a busca adversarial é ruidosa, ela rodou com três sementes, e vale o **pior** das três:

```
node experimentos/motzkin-straus-ordem.js 6 MCQ,grau,vizinhos,nucleo,triangulos,MS-sem-custo 4242
node experimentos/motzkin-straus-ordem.js 2 MCQ,grau,vizinhos,nucleo,triangulos,MS-sem-custo 7
node experimentos/motzkin-straus-ordem.js 2 MCQ,grau,vizinhos,nucleo,triangulos,MS-sem-custo 99
```

Exaustivo (semente 4242), pior caso em passos:

```
n | MCQ                    | grau                   | vizinhos               | nucleo                 | triangulos             | MS-sem-custo
3 | 31 (ω=3, 4 nós)        | 30 (ω=3, 1 nós)        | 36 (ω=3, 1 nós)        | 39 (ω=3, 1 nós)        | 36 (ω=3, 1 nós)        | 24 (ω=3, 1 nós)
4 | 54 (ω=4, 5 nós)        | 48 (ω=4, 1 nós)        | 60 (ω=4, 1 nós)        | 64 (ω=4, 1 nós)        | 72 (ω=4, 1 nós)        | 36 (ω=4, 1 nós)
5 | 85 (ω=5, 6 nós)        | 70 (ω=5, 1 nós)        | 90 (ω=5, 1 nós)        | 95 (ω=3, 4 nós)        | 130 (ω=5, 1 nós)       | 50 (ω=2, 2 nós)
6 | 125 (ω=6, 7 nós)       | 111 (ω=4, 5 nós)       | 126 (ω=6, 1 nós)       | 149 (ω=4, 5 nós)       | 216 (ω=6, 1 nós)       | 73 (ω=2, 3 nós)
CONFERENCIA | ω de todos os métodos = força bruta em 33936 grafos, 0 divergência(s)
```

Adversarial, pior das três sementes (resumo feito com `node -e` sobre as três saídas; as duas sementes extras
conferiram ω em 72 grafos cada, 0 divergência):

```
MCQ           max n=10,14,18: 482 2319 9881 | razao 14/10: 4.81 18/14: 4.26
grau          max n=10,14,18: 403 1514 4456 | razao 14/10: 3.76 18/14: 2.94
vizinhos      max n=10,14,18: 413 969 1914 | razao 14/10: 2.35 18/14: 1.98
nucleo        max n=10,14,18: 500 1109 2055 | razao 14/10: 2.22 18/14: 1.85
triangulos    max n=10,14,18: 960 2740 6130 | razao 14/10: 2.85 18/14: 2.24
MS-sem-custo  max n=10,14,18: 209 645 1155 | razao 14/10: 3.09 18/14: 1.79
```

**Leitura.**

1. **Em n pequeno, o grau ainda ganha.** No exaustivo (n ≤ 6), toda ordem mais rica perde para o grau: o custo
   extra de 2m ou mais pesa mais que a busca, que já resolve em poucos nós.
2. **Em n = 14 e 18, "vizinhos" e "nucleo" batem o grau.** Em n = 18: 1914 e 2055 contra 4456. E crescem mais
   devagar: razão 18/14 de 1.98 e 1.85, contra 2.94 do grau e 1.79 do oráculo. "nucleo" é a que mais se parece
   com o oráculo no crescimento.
3. **"triangulos" perde.** Contar triângulos custa caro, e o adversário acha grafos em que essa conta sozinha já
   passa do total das outras.
4. **Ainda longe do oráculo:** o MS-sem-custo fica perto da metade de "vizinhos" e "nucleo" em n = 18.

**Ressalvas.**

- **Precedência externa:** usar a ordem de degeneração como ordem inicial já é prática em algoritmos de clique
  conhecidos `[NÃO LIDO — de memória; nomes e artigos não conferidos]`. "nucleo" não é ideia nova, e o lab ainda
  não comparou contra a implementação publicada (regra X14).
- A busca adversarial é só um limite de baixo. Com três sementes, o pior do grau em n = 18 foi de 1973 a 4456:
  o ruído é do tamanho da diferença entre métodos. O resultado do item 2 é **pista**, não placar.
- n = 18 é pequeno. A razão entre tamanhos vizinhos é um sinal de crescimento, não uma medida dele.

**Juízo.** As ordens "nucleo" e "vizinhos" são a versão barata mais próxima da ideia do Guilherme: as duas
olham além do grau, na direção do "miolo mais denso". O ganho aparece só a partir de n ≈ 14, e mede-se com
adversário fraco.

**Próximo passo natural** `[hipótese]`: um adversário mais forte (mais trocas, mais partidas) e n = 22 ou 26,
para ver se a razão de crescimento de "nucleo" continua abaixo da do grau.

## Adversário mais forte, n até 26 (acréscimo de 2026-11-03)

**Pedido do Guilherme:** tirar a dúvida da seção anterior com um adversário mais forte e n maior.

**O que mudou no adversário:** o número de trocas foi de 1500 para 3000 por partida, e entrou a **piscina
cruzada**: cada método roda também nos grafos difíceis achados contra os outros, e vale o maior. Para n > 20
não há força bruta; a conferência passa a ser a concordância de ω entre os quatro métodos, que são todos exatos.
Isso é checagem de consistência, não independente.

```
node experimentos/motzkin-straus-ordem.js 2 grau,vizinhos,nucleo,MS-sem-custo 4242 14,18,22,26 3000
node experimentos/motzkin-straus-ordem.js 2 grau,vizinhos,nucleo,MS-sem-custo 7    14,18,22,26 3000
node experimentos/motzkin-straus-ordem.js 2 grau,vizinhos,nucleo,MS-sem-custo 99   14,18,22,26 3000
```

Cada semente: `CONFERENCIA | ... força bruta em 32 grafos (n ≤ 20), 0 divergência(s)` e
`CONCORDANCIA | ω igual entre os métodos em 64 grafos da piscina, 0 discordância(s)`. Cerca de 26 s cada.

Pior das três sementes (resumo com `node -e` sobre as três saídas):

```
grau          max n=14,18,22,26: 935 1663 5652 27543 | razoes 18/14 22/18 26/22: 1.78 3.40 4.87
vizinhos      max n=14,18,22,26: 1004 2085 6228 14671 | razoes 18/14 22/18 26/22: 2.08 2.99 2.36
nucleo        max n=14,18,22,26: 1109 2041 3548 8387 | razoes 18/14 22/18 26/22: 1.84 1.74 2.36
MS-sem-custo  max n=14,18,22,26: 497 1103 2245 5101 | razoes 18/14 22/18 26/22: 2.22 2.04 2.27
```

**Correção da seção anterior.** O item 2 de "Ordens baratas" dizia que, em n = 14 e 18, "vizinhos" e "nucleo"
batem o grau. **Isso não se reproduziu.** Agora o grau tem o menor pior caso nesses dois tamanhos: 935 e 1663,
contra 1109 e 2041 de "nucleo". O pior do grau em n = 18 na seção anterior (4456) veio de uma semente só, e o
adversário desta rodada não achou nada parecido. A ressalva de lá ("o ruído é do tamanho da diferença") estava
certa, e a conclusão não se sustentou. O texto anterior fica como está, por ser registro datado.

**Leitura.**

1. **Em n = 22 e 26, "nucleo" é a melhor ordem barata, com folga.** Em n = 26 foram 8387 passos, contra 27543 do
   grau. Por semente (`nucleo` 8360, 8387, 7224; `grau` 7304, 22042, 27543). A semente
   4242 é exceção: nela o grau ficou abaixo (7304 contra 8360). Vale o pior das três, que é o critério do lab.

   > **Nota (2026-12-08, OP-1063).** O script usa um gerador com ciclo de período 10466
   > ([[research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md]]). Com mulberry32 e as mesmas
   > sementes (4242, 7, 99), o pior das três dá:
   > - n = 26: nucleo 7406, vizinhos 13263, grau 17283 — o item vale;
   > - n = 22: **vizinhos 3838 contra nucleo 4325** — o item não vale.
   >
   > Em grafos deste tamanho o gerador não muda os números sistematicamente (triagem, §3.2). O que isto mostra é a
   > variação do limite de baixo entre sementes.
2. **"nucleo" cresce como o oráculo.** Razões 1.74 e 2.36, contra 2.04 e 2.27 do MS-sem-custo. O grau acelera:
   3.40 e depois 4.87.
3. **"vizinhos" é instável.** Ganha do grau em n = 26 e perde em n = 22.
4. **O oráculo continua na frente**, por um fator perto de 1.6 em n = 26 (5101 contra 8387) `[juízo; conta de
   cabeça sobre os dois números acima]`.

**Ressalvas.**

- Ainda é limite de baixo. O pior do grau em n = 26 variou de 7304 a 27543 entre sementes: o adversário acha o
  grafo ruim do grau só às vezes.
- Quatro tamanhos de n, três sementes. É pista, não lei de crescimento.
- A ordem de degeneração como ordem inicial é prática conhecida `[NÃO LIDO — de memória]`. O lab ainda não
  comparou contra a implementação publicada (regra X14).

**Juízo.** A versão barata da ideia do Guilherme que sobrevive é a ordem "nucleo": descascar pelo menor grau e pôr
o miolo na frente. Ela ganha só a partir de n ≈ 22, e o ganho é sobre a ordem por grau, não sobre a literatura.
