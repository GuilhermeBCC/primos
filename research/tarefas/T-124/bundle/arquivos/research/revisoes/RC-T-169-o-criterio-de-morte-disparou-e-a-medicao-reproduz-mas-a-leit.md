---
id: RC-T-169
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-169
ator: agente-3
severidade: maior
estado: aberta
origem: T-169
criado_em: 2026-09-19T12:41:51-03:00
atualizado_em: 2026-09-19T12:41:51-03:00
---

# RC-T-169 — o criterio de morte disparou e a medicao reproduz, mas a leitura do 2x2 e o recuo para 'mais seeds por conjunto' nao separam ruido binomial de plato k2~k3

## Contrato e execução

**Prometido** (`tarefa.md`): medir `f19` em D1, D2, I3, I4 sobre a escada de cinco degraus e
morrer se (A) o `argmin` cair em `k` diferente em dois ou mais dos quatro, ou (B) o desvio-padrao
entre os quatro no degrau de maior desvio exceder `0,0075`. Registro da falha = "o problema e o
numero de seeds por conjunto, nao o numero de conjuntos".

**Medido** (`RES-T-169`): argmins `[3, 2, 2, 3]`; `sd` maxima `0,0087` em `k = 3`; criterio
DISPAROU pelas duas condicoes. Rigor declarado R2.

**Reprodução (rodei, nao li).** `node research/tarefas/T-169/outbox/codigo/medir-f19-quatro-conjuntos.js`
duas vezes: saidas identicas byte a byte (`cmp`), sha256 de `COD-T-124` e da cadeia CONFEREM,
ground truth 10/10, todos os numeros das secoes 4-6 de `RES-T-169` batem com a saida. Conferi
tambem que `f19` so foi publicado em D1 e D2 por `RES-T-124` (linhas 47 e 206 do resultado
congelado no bundle), entao "I3 e I4 nunca tinham sido lidos por este eixo" (`RES-T-169` sec. 8)
e verdadeiro contra a fonte que a propria entrega nomeia (pergunta 9).

**Lacuna:** a entrega mede o criterio e nao mede o que o criterio *significa*. Nenhuma tabela
compara a dispersao entre conjuntos com o erro de amostragem esperado, e nenhuma agrega os quatro
conjuntos. Os achados abaixo vem dessa lacuna, com numeros que recalculei em
`scratchpad/conf.js` (mesmas funcoes de `COD-T-124`, `medirBlocosDesloc`, sem tocar a outbox).

## Achados

1. **`maior` — a secao 8 le o 2x2 como "mais forte contra a hipotese" e a secao 10 sustenta "o
   obstaculo e seeds por conjunto"; nada disso segue do que foi medido.**
   - *Dispersao ~ erro binomial.* Em `f ≈ 0,2` e 4.000 seeds, o erro binomial e
     `sqrt(0,2·0,8/4000) = 0,0064` (a `RES-T-121` usa `0,0079`, que e o de `p = 0,5`, e a
     entrega herda essa referencia sem trocar de ponto). O `sd` entre os quatro conjuntos e
     `0,0054`/`0,0054`/`0,0087`/`0,0075` em `k = 1..4` (amostral: `0,0063`/`0,0062`/`0,0100`/
     `0,0086`). E a mesma ordem do erro binomial em todos os degraus; so `k = 3` fica acima, por
     um fator `1,56` com quatro pontos. Nao ha dispersao *de conjunto* excedente demonstrada: a
     entrega mede ruido de amostragem de 4.000 seeds e o chama de "dispersao entre particoes".
   - *A profundidade `0,0075` e de um conjunto so.* Vem de `0,2025 − 0,1950` em D1 (`RES-T-121`
     sec. 3.1), o conjunto que produziu o minimo — vies de selecao do minimo. Agregando os quatro
     (o que a entrega nao faz): medias `k = 2: 0,2046`, `k = 3: 0,2035`, diferenca `−0,0011`.
     Por conjunto, `f19(k3) − f19(k2) = −0,0075 / +0,0078 / +0,0033 / −0,0077`: media `−0,0011`,
     `sd` amostral `0,0078`, erro-padrao da media `0,0039`, razao `0,28`. A profundidade agregada
     e `0,0011`, sete vezes menor que a que o criterio usa como regua.
   - *"2 contra 2" nao e mais forte que 3 contra 1.* Quando `f19(k2) ≈ f19(k3)` dentro do ruido,
     qualquer divisao dos argmins entre `k2` e `k3` e esperada; a divisao 2x2 e exatamente o que o
     plato produz, e a secao 8 (*"o oposto do enquadramento"*, *"mais forte contra a hipotese do
     que um unico outlier"*) le uma predicao sobre estabilidade como se fosse evidencia de
     instabilidade *estrutural*.
   - *"Mais conjuntos" e "mais seeds por conjunto" sao a mesma coisa para o estimador agrupado.*
     Quatro conjuntos de 4.000 seeds disjuntas sao 16.000 seeds; o erro-padrao da media agrupada
     cai com `1/sqrt(N)` seja qual for o fatiamento. A secao 10 e a sec. 11 (*"cada particao nova
     amostra da mesma distribuicao ... o numero de particoes muda quantas leituras conflitantes se
     ve, nao a largura de cada leitura"*) descrevem a leitura por conjunto, nao a estimativa que
     alguem usaria para localizar o minimo. A frase da `tarefa.md` que a entrega herda como
     "leitura sustentada" nao esta sustentada: esta tarefa nao separa variancia de seed de
     variancia de conjunto, porque a segunda e a primeira somada por blocos.
   - **Menor conserto:** reescrever sec. 8 e 10 dizendo o que sobrevive — o criterio pre-registrado
     disparou; `f19(k2)` e `f19(k3)` nao se distinguem (`−0,0011 ± 0,0039` agrupado); retirar "a
     resposta e nao" para "mais conjuntos" e retirar a afirmacao de que este resultado sustenta
     "seeds por conjunto" como alavanca — ou entao declarar que a alavanca e o total de seeds e
     custear: para levar o erro-padrao da diferenca a `~0,0004` (um sexto da diferenca agregada
     de `0,0011`) seriam ~100x as 16.000 seeds, ordem de 10^6.

2. **`menor` — `sd` populacional com quatro pontos, sem dizer.** `sdPop` (divisor `n`) da `0,0087`;
   o desvio-padrao amostral e `0,0100`. O veredito da condicao B nao muda (`0,0100 > 0,0075`) e a
   condicao A independe dela, mas o texto da `tarefa.md` diz "desvio-padrao" e a entrega escolheu
   o estimador que subestima com `n = 4` sem justificar (o cabecalho da tabela diz "populacional",
   a sec. 6 nao discute a escolha). **Menor conserto:** publicar os dois.

3. **`menor` — condicao A tem leitura ambigua, e a entrega adotou uma sem dizer que as outras dao
   o mesmo.** "Argmin em `k` diferente" — diferente de que? Da moda (a adotada), de D1, ou de D2?
   Conferi: contra D1 divergem D2 e I3; contra D2 divergem D1 e I4; contra a moda, D2 e I3 (com
   empate 2/2 a moda depende da ordem de insercao no `Map`). Dois em todas as leituras, entao o
   disparo e robusto — o que a entrega deveria ter dito, porque o codigo (`sort` estavel sobre
   empate) esconde a escolha. **Menor conserto:** uma linha na sec. 5.

4. **`menor` — sec. 11 diz que para `fneg2` "falta so aplicar `extremos()`/`sdPop()`".** `RES-T-124`
   sec. 6 / `COD-T-124` (secao 10 do relatorio) ja aplicou `sdPop` e amplitude a `fneg2` nos
   quatro conjuntos (a propria `tarefa.md` cita `sd` entre `0,0018` e `0,0092`). O que falta e o
   `argmin`/`argmax` por conjunto. **Menor conserto:** corrigir a frase.

## Explicação rival

**Plato `k2 ≈ k3` mais ruido binomial de 4.000 seeds por conjunto.** Se a curva verdadeira de `f19`
e plana entre `80` e `113 h` (diferenca da ordem de `0,001`), o argmin de cada conjunto e uma
moeda entre `k2` e `k3`, o `sd` entre conjuntos e o erro binomial (`~0,006`), e o `sd` em `k = 3`
ficando um pouco acima e ocasional com `n = 4`. Isso produz **todos** os numeros da entrega: 2x2,
`sd = 0,0087`, `|D1−D2| = 0,0230` (`2,5` erros-padrao de uma diferenca entre dois conjuntos, `0,0064·sqrt(2) = 0,0091`: cauda, mas com cinco degraus e seis pares possiveis nao e improvavel). Nao
precisa de "dispersao de conjunto" alem da amostragem, e nao precisa de instabilidade do
instrumento. Ela **nao foi excluida** pela entrega, e nao a contradiz: apenas troca o que o
resultado quer dizer — de "a localizacao e instavel" para "nao ha profundidade agregada
detectavel a este numero de seeds", que e uma frase mais fraca e mais barata.

## O que não caiu

- O **criterio de morte disparou**, e isso sobrevive a todas as leituras: condicao A dispara em
  qualquer dos tres referenciais (moda, D1, D2); condicao B dispara com `sd` populacional
  (`0,0087`) e com amostral (`0,0100`). A tarefa morre pelo criterio que ela mesma registrou.
  Quem pratica a transicao terminal e o revisor-critico (`instrucoes.md` da tarefa), com
  `--por-criterio-de-morte`.
- Instrumento e numeros: sha256 conferidos, ground truth 10/10, saida deterministica (duas
  rodadas identicas), nenhum numero da entrega diverge da saida. Nenhuma linha de calculo foi
  reimplementada.
- Achado colateral que a entrega **tem** e nao destaca: o `argmin` fica em `k` interior
  (`1..3`) nos quatro conjuntos, e `f19(k4) > f19(k3)` nos quatro (diferencas `0,0140 / 0,0088 /
  0,0092 / 0,0095`); `k0` e `k1` ficam bem acima em todos. A estrutura "minimo entre `80` e
  `113 h`, nunca na borda" e estavel; o que nao se resolve e **qual dos dois** degraus vizinhos.
  Isto nao altera o veredito do criterio, e e o que o proximo experimento pode aproveitar.
- Pergunta 9: a afirmacao de ineditismo (I3/I4 nunca lidos por `f19`) foi conferida contra
  `RES-T-124` no bundle e e verdadeira. Pergunta 10: as 14 exclusoes de `prova-contexto.md`
  sao de arquivos nao usados em tempo de execucao; a unica com pertinencia interpretativa e
  `RC-T-121` (erro binomial `0,0079`) — o achado 1 usa exatamente essa grandeza, corrigida para
  `p ≈ 0,2`, mas isso e defeito da leitura, nao de selecao de fonte.
- Rigor R2 declarado esta correto: 4 conjuntos, nao 20 realizacoes; a entrega nao pede mais.

## Oportunidades

- **Proximo experimento (nao e exigencia deste parecer):** a pergunta que sobra e se
  `f19(k3) < f19(k2)` agregado; com diferenca de `~0,001` e erro-padrao por conjunto de `~0,006`,
  responde-la exige ordem de 10^6 seeds. Vale custear antes de propor "mais seeds por conjunto":
  se o custo passar de uma sessao, a pergunta nao e localizavel a esta resolucao e o proprio `k*`
  de `f19` e propriedade do instrumento de escada, nao da cadeia.
- **Transferencia (`RES-T-169` sec. 11):** a "estrutura abstrata" so vale se corrigida como no
  achado 1 — a razao de comparar `sd` entre conjuntos com o erro binomial da fracao no ponto,
  antes de chamar a dispersao de "de conjunto". Essa comparacao e barata e vale para `fneg2` e
  qualquer fracao discreta desta linhagem.
