---
id: research.avaliacoes.arxiv-labs-2026-11-24.varredura
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
fonte_autoria: autores dos artigos do arXiv citados
fonte_url: https://arxiv.org/
fonte_data: 2026-11-24
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Artigos recentes do arXiv (maio a novembro de 2026) que tocam os labs abertos

> [!aviso] **Os artigos não são deste projeto nem de Guilherme Farias Lima.** Pedido do Guilherme em chat
> (2026-11-24): *"agora busque o arxiv por publicações recentes que se relacionam com os labs"*. Executado pelo agente
> (arquiteto, em chat). **Tudo aqui foi lido só pelo resumo** [LIDO — abstract]. Nenhum corpo de artigo foi lido.
> Então nenhuma frase abaixo diz o que um artigo **não** faz. Nada passou por `revisor-critico` nem
> `revisor-integrador`.

## 1. Como foi feito

- Dados: [[research/avaliacoes/arxiv-labs-2026-11-24/arxiv.json.meta.md]]. 24 consultas por tema nos 11 labs
  abertos, mais uma de controle, que achou 108. Artigos submetidos a partir de 2026-05-01: 122 únicos.
- Li os títulos dos 122 e o resumo de 31. Esses 31 foram escolhidos pelo título.
- Conferi a precedência nos labs com `grep -rlE "<termo>" research/labs fontes-legadas/labs` (GNU grep 3.0; controle
  `Paley`: 35 arquivos em `research/labs`).

## 2. O que vale olhar, por lab

Força da ligação `[juízo]`: **forte** quer dizer que o artigo trata a quantidade do lab ou um vizinho imediato dela;
**média** quer dizer ferramenta ou contexto.

### `clique-maximo-espacos`

- **forte — arXiv:2607.11726, Krpan e Povh, "Improving Upper Bounds for the Maximum Clique Problem using Reduction
  Rules".** Pelo resumo, juntam core e truss com um teste de teto para ω, o (k,ω^u)-core e o (k,d,ω^u)-truss, com
  algoritmo de descascar e prova de correção. É a combinação "escada de filtros + teto" do lab, e o critério de
  encerramento do lab cita nucleus decomposition. Precedência: `Krpan|Povh` deu 0 arquivos nos labs. `truss` deu 10,
  porque o lab já conhece core, truss e nucleus (`camada-de-bits-2026-11-02.md` l. 979).
- **média — arXiv:2610.01911, Miri, Emami e Wang.** Motzkin-Straus regularizado, com mínimo τ/ω(G). O lab já tem
  `motzkin-straus-ordem-2026-11-03.md`.
- **média — arXiv:2609.40263, Gilani e Zhou.** Cota inferior **quântica** de consultas para achar K_r. O lab conta
  consultas clássicas e determinísticas no pior caso; é outro modelo.
- **média — arXiv:2605.16948, Yang, Yu, Liu e Gu.** Ramifica e limita para clique com até k arestas **faltando**. É
  parente das "ausentes" do lab, e o resumo diz que acha subproblemas intermediários que se resolvem rápido sem
  ramificar.
- **média — arXiv:2611.28307, Le, Pavan, Pérez-Giménez e Vinodchandran.** Achar cliques grandes em G(n,1/2). O lab
  mede nessa família, mas o artigo busca clique grande, não o máximo provado.

### `sato-tate-vertical-cliques`

- **forte, mas já conhecido — arXiv:2607.17418, Buchaev e Tsfasman.** Padrões de resíduo quadrático de comprimento 4
  e 5, contados por traços de Frobenius em curvas hiperelípticas. O PDF e o texto já estão em
  `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/`, e a auditoria de precedência do lab tem uma seção sobre
  ele. **Nada novo.**
- **média — arXiv:2609.32077, Bogart e Jiménez-Salazar.** Pelo resumo, o coeficiente de codegrau 3 do polinômio
  cromático dos grafos de Paley **não** é polinomial no número de vértices, a partir de algum ponto. Toca a pergunta do
  lab, que é se `c_k(P_p)` tem fórmula fechada em p **e** nos invariantes quadráticos. Precedência: 0 arquivos.

### `curvas-elipticas-schoof`

- **forte — arXiv:2609.30573, Lee, Mayle e Rakvi, "Congruence obstructions in the refined Koblitz conjecture".** O lab
  mede ρ(q,d), a frequência de q | N_p dividida por 1/q. Pelo resumo, o artigo classifica quando a imagem de Galois mod
  q impede q | N_p, e diz que, sem CM, tudo se decide no nível 210. É a teoria que prevê ρ. O resumo fala de curvas
  **sem** CM, e o lab olha discriminante CM d: a ligação é por vizinhança. Precedência: `Zywina|Koblitz` só aparece em
  duas referências de hipergeométricas, de outro lab.
- **média — arXiv:2608.29938, Güloğlu, Hamakiotes, Lee e Wang.** Koblitz em média, com p em progressão aritmética.

### `informacao-crivo-gaps`

- **forte — arXiv:2608.26384, Holt, "Discrete dynamics of Eratosthenes sieve".** Pelo resumo, o ciclo de gaps
  G(p#) de cada estágio do crivo e uma recursão para o próximo, com cadeias de Markov que dão modelos **exatos** das
  populações de constelações. O lab mede bits sobre classes locais de gaps vindos de hiperplanos primoriais; isso é o
  modelo exato do lado do crivo. Precedência: `Holt` deu 0 arquivos.
- **média — arXiv:2606.08395, Liao.** Teoria da informação sobre eventos de primos gêmeos e gaps, até 5×10⁹. O tema
  é próximo; pelo resumo é estudo empírico de modelos de Markov.

### `mertens-oscilacao-segunda-ordem`

- **forte — arXiv:2608.01498, Broadbent, Fiori, Kadiri, Ng e outros, "Bounds for Mertens Sums".** Cotas explícitas
  novas para ∏(1 − 1/p), que é o `restante(p)` do lab. Servem de envelope teórico para O(p). Precedência: 0 arquivos.
- **média — arXiv:2607.25002, Verjovsky.** "Quão aleatória é a função de Möbius", expositivo. Conversa com a lição do
  lab de que nenhuma estatística testada separa os primos de sequências aleatórias.

### `crivagem-kummer-altas-dimensoes` e `p007-lei-parabolica-r3`

- **média — arXiv:2608.08098, Jelinek, "Binomial coefficients coprime to 6".** Primeira cota não trivial para
  binomiais não divisíveis por um d com dois primos. O lab Kummer mede densidade de multinomiais com valoração limitada
  para **todo** primo; é vizinho.

### Sem achado útil nesta busca

`crivo-tensorial-bridge` (as duas consultas de variância em progressões deram geodésicas fechadas, falso positivo),
`generalizacao-espectral-algebrica` (o grafo coprimo aparece só em Ramsey e rotulação), `unificacao-fine-structure-alpha`
e `programa-milenio-rota-ao-enunciado-oficial`. Para o milênio vieram critérios equivalentes à RH (arXiv:2611.10726,
2610.10584, 2608.24827, 2609.26787), não provas. Zero aqui é **desta** busca por palavra, não ausência na literatura.

## 3. Oportunidades registradas (§2.9)

Uma por achado forte e novo; ver a fila. Quem detecta não decide se vale.
