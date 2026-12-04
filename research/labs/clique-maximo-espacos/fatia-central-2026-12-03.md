---
id: research.labs.clique-maximo-espacos.fatia-central-2026-12-03
tipo_documento: estudo.relatorio
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-03
atualizado_em: 2026-12-03
tipo_enunciado: resultado_computacional
estado_epistemico: em_teste
rigor: R1
fase_estudo: exploratorio
---

# A fatia central do clique, testada no lab

**Pedido do Guilherme (2026-12-03):** *"teste a fatia central do clique no lab"*. Executado pelo agente (arquiteto, em
chat). Sem parecer de `revisor-critico` nem de `revisor-integrador`.

**Posição na fronteira (§2.13).** É **instrumento**. Não move nenhum número de
[[research/labs/clique-maximo-espacos/fronteira.md]]. Serve à triagem da parte 2 do algoritmo: diz onde, dentro das
fatias, os decisores baratos do lab funcionam e onde não.

**De onde vem o teste.** [[research/labs/clique-maximo-espacos/literatura-monotono-fatias-2026-12-03.md]] §3, a partir de
Wegener 1987, §6.14 `[LIDO]`:
- **fatia canônica** (exatamente C(m,2) arestas): há m-clique ⇔ pelo menos m vértices têm grau ≥ m − 1 (Teorema 14.1);
- **fatia central** (exatamente ⌈C(N,2)/2⌉ arestas): tão difícil quanto o clique, pela redução de Dunne (Teorema 14.2).

## 1. O script

`experimentos/fatia-central.js`. Bitset em BigInt, porque as instâncias centrais têm até 100 vértices e os scripts
antigos do lab usam máscara de 32 bits.

- **BK:** pivô e corte por cores, o mesmo desenho de `trechos-consistencia.js`.
- **Decisores baratos** para "há k-clique?", todos tetos ou pisos:
  - **GRAU**: a regra do Teorema 14.1;
  - **NUCL**: descascar vértices de grau < k − 1 e ver se sobram k;
  - **CORES**: coloração gulosa ≥ k;
  - **GUL**: clique guloso ≥ k (piso).
  - Os três primeiros são condições **necessárias** para k-clique. Quando dizem "não", estão certos.
- **A redução de Dunne**, como a prova do Teorema 14.2 a descreve. De H em n vértices (n par, l arestas,
  l ≥ C(n/2,2)) sai G' em 5n vértices:
  - w_1..w_2n formam um 2n-clique, ligado a todo vértice de H;
  - as arestas (w_i, w_2n+i) ficam fora;
  - das 8n² − 3n arestas restantes que tocam W, exatamente r ficam, sorteadas, para G' ter ⌈C(5n,2)/2⌉ arestas.
  - Então ω(G') ≥ 5n/2 ⇔ ω(H) ≥ n/2. O script confere a contagem de arestas e para se ela falhar.

## 2. Conferências

| comando (2026-12-03) | o que conferiu | resultado |
|---|---|---|
| `node experimentos/fatia-central.js conferir 14 30` | BK contra força bruta (todos os subconjuntos), n = 4..14, p = 0.3/0.5/0.7/0.9, 30 sementes | 1320 grafos, 0 divergências |
| `node experimentos/fatia-central.js canonica 14 50` | regra GRAU contra BK em grafos com exatamente C(m,2) arestas, n = 6..14, m = 3..n, 50 por par (1/3 com o m-clique, 1/3 com o m-clique sem uma aresta e uma aresta para fora, 1/3 sorteados) | 3600 grafos, 1459 com m-clique, GRAU ≠ BK: **0** |

**Leitura.** Na fatia canônica, contar graus decide o clique sem erro, como o Teorema 14.1 diz.

## 3. A fatia central

Fonte: `node experimentos/fatia-central.js central 10,12,14,16,18,20 20` (2026-12-03, 49 s). 20 sorteios por família e
n.

**Famílias de H:**
- **KM**: K_n menos emparelhamento perfeito. ω = n/2, resposta **sim**. É a família da barriga do lab (3^(n/2)
  cliques, `algoritmo-em-construcao.md` l. 146–148).
- **C5C5M**: complemento de (C5 + C5 + emparelhamento). É a junção de dois C5 com pares sem aresta. ω = n/2 − 1,
  resposta **não**. É a obstrução de ciclo ímpar que já derruba CORES no lab (`algoritmo-em-construcao.md`,
  junções de C5, l. 316–335).
- **PLANT**: G(n,1/2) com n/2-clique plantado. Resposta **sim**.
- **GNP75**: G(n, 0.75). A resposta varia.

Contagens "x/20" são quantas das 20 instâncias. "certo" quer dizer resposta igual à do BK.

| família | n | n' = 5n | sim | redução certa | GRAU certo | NUCL certo | CORES certo | fecha sem busca | BK(H) pior | BK(G') pior |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| KM | 10 | 50 | 20 | 20 | 20 | 20 | 20 | 20 | 91 | 1192 |
| KM | 20 | 100 | 20 | 20 | 20 | 20 | 20 | 20 | 331 | 4443 |
| C5C5M | 10 | 50 | 0 | 20 | 0 | 0 | 0 | 0 | 164 | 2895 |
| C5C5M | 14 | 70 | 0 | 20 | 0 | 0 | 0 | 0 | 723 | 9072 |
| C5C5M | 20 | 100 | 0 | 20 | 0 | 0 | 0 | 0 | 6003 | 34586 |
| PLANT | 20 | 100 | 20 | 20 | 20 | 20 | 20 | 20 | 370 | 4587 |
| GNP75 | 12 | 60 | 17 | 20 | 17 | 17 | 17 | 17 | 179 | 2703 |
| GNP75 | 18 | 90 | 4 | 20 | 4 | 4 | 8 | 8 | 452 | 6731 |
| GNP75 | 20 | 100 | 3 | 20 | 3 | 3 | 10 | 10 | 692 | 10563 |

As linhas omitidas (n = 12, 14, 16, 18 das famílias KM e PLANT, e as outras de C5C5M e GNP75) estão na mesma saída e
seguem o mesmo padrão: em KM e PLANT, tudo 20/20; em C5C5M, todo teto 0/20.

**Linha de base, sem estrutura** (mesma saída): grafo uniforme com exatamente ⌈C(N,2)/2⌉ arestas em N = 50..100
vértices, 20 sorteios cada. Nenhum tem N/2-clique. CORES respondeu certo em 20/20, e a busca não foi precisa em 20/20,
para todo N.

## 4. Leitura

1. **A redução funciona no código do lab.** Todas as instâncias deram ω(G') ≥ 5n/2 ⇔ ω(H) ≥ n/2: 480/480 em 24
   linhas, somando a coluna "red" da saída com `awk` (2026-12-03; uma segunda execução deu a mesma saída).
2. **Na fatia canônica, contar basta; na central, não.** A mesma regra GRAU que acertou 3600/3600 na canônica errou
   todos os "não" de C5C5M na central (0/20 em cada n). Ali ela não vale, e o teste confirma que não há atalho
   parecido.
3. **A fatia central sorteada é fácil.** A cor gulosa decide todos os grafos uniformes da fatia central. A dificuldade
   está em instâncias com estrutura, não no grafo típico da fatia. As medições do lab em G(n,1/2), que ficam perto da
   fatia central, estavam no lado fácil dela `[juízo]`.
4. **A dificuldade de H passa para G'.** Em G', os decisores baratos erram na mesma obstrução de ciclo ímpar (C5C5M)
   que já derruba CORES nas junções de C5 do lab. Os decisores não foram rodados no próprio H, então "erram nos mesmos
   H" é `[juízo]`, não medida. O custo do BK em G' cresce junto com o de H. Em C5C5M, de n = 10 a 20, BK(H) cresceu
   36.6 vezes e BK(G') 11.9 vezes (`node -e` sobre as colunas da saída: 6003/164 e 34586/2895).
5. **Para a parte 2 e o K-FLOOR** `[juízo]`: dentro da fatia central vivem as mesmas famílias difíceis que o lab já
   conhece. Restringir a grafos com número fixo de arestas não tira do caminho nenhuma das obstruções medidas. É o que
   o Teorema 14.2 prevê, agora visto nas famílias do próprio lab.

## 5. O que não foi feito

- TRECHO e PECAS, que consertam a junção de C5 em H (`algoritmo-em-construcao.md` l. 337–380), não rodaram em G':
  o código deles usa máscara de 32 bits. Saber se eles consertam C5C5M também na fatia central é o próximo teste
  natural.
- n só até 20 (G' até 100 vértices). O BK ficou pequeno em todas as linhas, e nada aqui diz qual é o crescimento
  assintótico.
- Nada disto mede complexidade de circuito. O teste mede decisores e o BK, não o tamanho mínimo de circuito monótono,
  que é o objeto do K-FLOOR.

## Histórico

`fatia-central-2026-12-03.log.md`.
