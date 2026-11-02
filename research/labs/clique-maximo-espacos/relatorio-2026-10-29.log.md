---
id: research.historico.labs-clique-maximo-espacos-relatorio-2026-10-29
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/relatorio-2026-10-29.md
criado_em: 2026-10-29
atualizado_em: 2026-10-29
---

# Histórico — relatorio-2026-10-29.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-29 | arquiteto | ordem do dono em chat, 2026-10-29 | criacao | registra os oito experimentos exploratorios e a pagina da sessao de 2026-10-29, a pedido do dono, para que hipoteses e saidas medidas nao se percam fora do repositorio; estado rascunho, sem parecer critico | 4b9bd08c1a89 |
| 2 | 2026-10-29 | arquiteto | parecer do revisor da sessao, 2026-10-29 | correcao | revisor adversarial da sessao (sonnet) reproduziu todos os numeros sem divergencia e apontou 9 menores de redacao; aplicados: perda total <= 2^\|A\| fora do caso de igualdade; ressalva 'sem pre-processamento' no argumento NP; conclusao da visao local marcada como dedutiva e erros_mod=0 como conferencia de decodificacao; 0 colisoes de produto/base 2 marcado como esperado; convergencia das listas marcada como injetividade por construcao; titulo da secao 8 deixa de dizer 'resultado mais forte'; limites 19/18/18/17 de G(30,0.9) explicitados; 'esparso' removido de G(n,1/2); origem da reproducao explicitada | 092a0902352c |
| 3 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 10: Guilherme pediu busca de padrões que diminuam a conferência de arestas; busca-padroes-conferencia.js testou 7 padrões em 30000 grafos (4 com prova, 3 controles refutados) e mediu a economia em 7 famílias | dd0b70fe1881 |
| 4 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11: Guilherme pediu conferência instantânea por camada (mod/divisão); teste-camada-instantanea.js mostra o teste por mod e por bits por conjunto, o número da camada L_m e o custo de montá-lo, com a barreira NP declarada | 2a377aa7d813 |
| 5 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11 ganha o exemplo do K4 do Guilherme, com exemplo-k4-mod.js: 64 grafos, 0 erros | 3ef7a05b4d33 |
| 6 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11: Guilherme perguntou se o mod vale para 5 vértices; exemplo-k4-mod.js passou a aceitar n e conferiu todos os grafos de 5 e de 6 vértices, 0 erros | de2b3737437e |
| 7 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 12: Guilherme pediu para procurar se dá para saber se existe 3-clique com uma única operação; triangulo-uma-multiplicacao.js mostra uma multiplicação de inteiros + E bit a bit, conferida em 543 grafos, com o tamanho dos números e a precedência de Itai-Rodeh marcada por profundidade de leitura | 40c48ce2969c |
| 8 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11: Guilherme perguntou se primos com mod dizem se existe 3-clique ou 4-clique no grafo de 5v com uma única operação; uma-operacao-primos-5v.js testou 4 formas nos 1024 grafos (nenhuma das três sem tabela funciona) e a prova curta de por que N mod K = 0 não pode funcionar | b047a2326ad9 |
| 9 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11: Guilherme pediu ajuste na relação aresta-primo e busca no projeto por pesquisas grafo-primo; registradas as 4 fontes internas e o teste vertice-primo-mdc.js (primo por vértice + mdc), com a ressalva do gêmeo em bits | f1417e025d58 |
| 10 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | seção 11: Guilherme pediu para ver como a conta por camada é feita com primo por vértice; exemplo-vertice-camadas.js mostra o passo a passo no grafo de 5v e confere cada camada com a força bruta | 25ca8e64b77a |
| 11 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §13: peneira de bits proposta pelo Guilherme (um bit por subconjunto, aresta ausente apaga os que contem as duas pontas), com prova curta, custo medido por peneira-bits-cliques.js e comparacao com a subida por candidatos | 1839919fb9f2 |
| 12 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §14: benchmark pedido pelo Guilherme (forca bruta, primos-mod, peneira-bits, ramificacao com coloracao) para saber se o custo por operacao da peneira compensa; medido por benchmark-quatro-metodos.js | 8eb9cd4c582c |
| 13 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §15: peneira por dobra pedida pelo Guilherme para zerar repeticoes (construir B_k+1 a partir de B_k em vez de apagar), com prova curta, medicao por peneira-sem-repeticao.js e ordem por degenerescencia | 71b4791b9750 |
| 14 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §16: dobra com corte por cores (continuacao autorizada pelo Guilherme), lista de palavras vivas para nao varrer palavra vazia, medido por peneira-com-poda.js contra a ramificacao | 29e5214dc6d3 |
| 15 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §17: dobra local sem vetor de 2^n bits (ordem do Guilherme, pode fazer), medida por dobra-local.js em grafos de 50 a 200 vertices contra a ramificacao; perdeu no relogio | 49b247bdcc2a |
| 16 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §18: dobra local com bits (ordem do Guilherme, pode seguir) para separar perda da ideia e da implementacao; medido por dobra-local-bits.js nos mesmos grafos da §17 | ba8ca9d76247 |
| 17 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §19: ordem pelas cores dentro de cada pedaco (ordem do Guilherme, pode seguir), medida por dobra-cores.js; isola o efeito da peneira nas folhas e da direcao; a peneira nao acrescenta nada medivel acima de 100 vertices | 8685acb18f57 |
| 18 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | acrescenta §20: regras de exclusao pedidas pelo Guilherme para uma abordagem nova (o que nao fazer), cada uma com a evidencia medida ou provada nas secoes 10 a 19 | d7684c6ec9be |
| 19 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | extensao | nota ao fim da §20 apontando para a versao viva em regras-de-exclusao.md; a §20 fica como registro datado | d65cc473fb68 |
| 20 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §21: tabela de repeticao de arestas por camada em 6 vertices pedida pelo Guilherme, com regra C(n-2,k-2) e prova curta, medida por repeticoes-arestas.js | f580a61c514f |
| 21 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §22: gargalo da dobra pedido pelo Guilherme, medido por gargalo-dobra.js (degraus do meio, leituras vazias, ultimo vertice) | d065dab615dd |
| 22 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §23: exploracao pedida pelo Guilherme sobre pular o meio (limites que se encontram, descida pelas ausentes, meio-a-meio com tabela do OU), medida por pular-o-meio.js | 7436e5e2ea48 |
| 23 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §24: arestas ordenadas por conectividade com exclusao dos de mesmo tamanho e menores, ideia do Guilherme, medida por arestas-ordenadas.js e limite-vizinhos-comuns.js; a parada nunca disparou | 83f8b988a752 |
| 24 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §24: descida pelas ausentes pedida pelo Guilherme (qual aresta escolher, lado contrario pelo complemento), medida por descida-dois-lados.js | aa6d0db939e5 |
| 25 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | correcao | renumera para §25 a secao da descida pelas ausentes: outra sessao gravou uma §24 (arestas por conectividade) ao mesmo tempo; a entrada 24 deste historico fala da §24 que agora e §25 | 80946c601a62 |
| 26 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §26: descida R3/R4 medida no relogio de 50 a 200 vertices (ordem do Guilherme, pode fazer), por descida-tempo.js; vitoria nos densos e real mas estreita | cabfd91d1419 |
| 27 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §27: busca do centro para o topo e a base (ideia do Guilherme) e divisao do impar por aresta ausente, medidas por centro-para-fora.js; corrige a paridade (o centro duplo e do impar) | 969b9bd646c0 |
| 28 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §28: busca por metades nas camadas desenhada pelo Guilherme, com rastro pergunta a pergunta, medida por busca-por-metades.js; o custo fica nas perguntas K_omega e K_omega+1 | 2aefaf862403 |
| 29 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §29: tetos mais fortes (nucleo, DSATUR, recoloracao) na pergunta cara D(omega+1), medidos por teto-limiar.js | 50ee44cd582b |
| 30 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta §30: placar por passos no pior caso (criterio do Guilherme), exato ate 7 vertices e adversarial ate 18, medido por pior-caso.js | 8072bb4f033e |
