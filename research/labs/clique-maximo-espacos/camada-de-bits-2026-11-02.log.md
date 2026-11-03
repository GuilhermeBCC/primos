---
id: research.historico.labs-clique-maximo-espacos-camada-de-bits-2026-11-02
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/camada-de-bits-2026-11-02.md
criado_em: 2026-11-02
atualizado_em: 2026-11-02
---

# Histórico — camada-de-bits-2026-11-02.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-02 | arquiteto | pedido do Guilherme: salvar os dois modos (copias+AND e apagar) de G=509 para o numero dos 3-cliques e tornar pesquisa | criacao | registrar os dois modos, a conferencia contra forca bruta, o custo em blocos e o empate entre eles; precedencia nas secoes 11 e 13 do relatorio | 9545292424cf |
| 2 | 2026-11-02 | arquiteto | pedido do Guilherme: seguir a pergunta aberta da ordem das luzes | extensao | responde a pergunta aberta: ordem por giros em Z_p (p primo) faz todas as k copias virarem rotacoes de campo inteiro; conferido 2264/2264; custo a 1.05 do piso de palavras com p=61 | 67ba21a42724 |
| 3 | 2026-11-02 | arquiteto | pedido do Guilherme: testar cliques maiores que 5 | extensao | os testes anteriores iam so ate k=5; camada-cliques-grandes.js confere os tres metodos em todas as camadas ate k=n (maior k=16), 99/99 | 12d6bbd5ffaa |
| 4 | 2026-11-02 | arquiteto | pergunta do Guilherme: existem mais modos alem de A e B? | extensao | registra os modos C (2 filhos + 1 aresta), D (dobra) e E (metades), conferidos 99/99 contra forca bruta; C le 3 luzes em qualquer camada, A le k | cfa05adbecbf |
| 5 | 2026-11-02 | arquiteto | observacao do Guilherme: C, D e E nao seguiam o exemplo de usar numeros | extensao | mostra C, D e E como copias de numeros de camada + AND no exemplo 5v (G=509 -> 198 -> 0), com modos-numeros-5v.js | 106ebfd4a33d |
| 6 | 2026-11-02 | arquiteto | pergunta do Guilherme: modos diretos (B, F) seriam o melhor para a busca binaria nas camadas? | extensao | registra o modo direto F e mede a busca binaria com modos diretos contra a escada: perde de 1.1 a 1365.4 vezes, porque o meio e a maior camada e o nao le tudo | 365db6ace610 |
| 7 | 2026-11-02 | arquiteto | pergunta do Guilherme: algum modo olha o grafo inteiro de uma vez? | extensao | mede teto e piso espectrais e Motzkin-Straus (replicador) contra omega exato em 11 grafos; espectros 0/11, MS 8/11 com 5 certificados; theta de Lovasz fica como proximo candidato | da194bf2f717 |
| 8 | 2026-11-02 | arquiteto | pergunta do Guilherme: comparar tempo das possibilidades removidas pelo espectro com o tempo de verificacao | extensao | espectro-poda.js: lambda1 custa 10-73 ms, mais que a busca binaria inteira (0.2-21 ms); a poda remove perguntas que ja eram quase de graca | 0e1ba5fbed1d |
| 9 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Os zeros da cadeia de bits': pedido do Guilherme de usar os 0 alem dos 1; zeros-certificado.js confere que 0 em L_k = contem ausente e mede tres certificados de 0 (emparelhamento, cores, cores - blocos de 3) | 2649934f7cbd |
| 10 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Modo contador': ideia do Guilherme da aresta como conjunto com valor e teste automatico de completude; contador-de-arestas.js soma K_e em casas de b bits e testa pelo bit de cima, 23920/23920 contra forca bruta | 0010d1366ccc |
| 11 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'O que a visao de contador revela': pergunta do Guilherme sobre o que aprender; contador-momentos.js mede linearidade (26123/26123), momentos so dao sim fraco, e par estrela/triangulo com mesmos momentos mostra que nao nao sai de contagem | be3c0959e991 |
| 12 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Busca guiada pelo quanto falta': teste pedido pelo Guilherme; quanto-falta.js mostra que a guiada acha o sim rapido no denso mas dar omega de presente quase nao encurta a prova (gargalo e o nao) | bf19537dec8b |
| 13 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'O gargalo pelas contagens de cliques inferiores': hipotese do Guilherme; contagem-inferior.js mostra que totais globais nao decidem (7v) mas descascar local L1-L3 prova o nao em 6 de 8 grafos e em todos os 7v testados, complementar as cores | b00fdbded67b |
| 14 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'De qual nivel cada grafo precisa': descascar-niveis.js mede o menor nivel J; aleatorios pedem J 2-4, Paley e Moon-Moser pedem J = omega (forca bruta), porque simetria iguala as contagens | 948d077015ae |
| 15 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Usar a simetria em vez de sofrer com ela': pedido do Guilherme a partir da OP-970 Relacao 2; simetria-orbitas.js mede fixar vertice/aresta e ramificacao por orbitas; ganho limitado ao tamanho do grupo, pedaco que sobra e o alvo | 1767fa60229e |
| 16 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Pior caso em grafos gerais, sem familias': pedido do Guilherme de sair do Paley; nao-pior-caso-geral.js (exaustivo n=5,6 e adversarial n=8..14) acha grafos gerais que exigem J = omega, entao o descascar e forca bruta no pior caso | 2eccec8dfb61 |
| 17 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Pular as camadas ate o clique ja achado': ideia do Guilherme; pular-camadas.js mostra que pular piora 9 a 614 vezes nos modos de camada porque as camadas de baixo sao a poda que barateia o nao | 87a316a996a0 |
| 18 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Impacto da aresta com identificadores que se cancelam': ideia do Guilherme de somar ids com eliminacao de repetidos; xor-identificadores.js mostra 1 3 3 1 = C(n-2,k-2), XOR de 1 bit perde a conta, ids sorteados de 16 bits acertam todos, numero unico por camada responde 'todos' e nao 'existe' | 35da3851db0f |
| 19 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Busca pelo melhor identificador': pedido do Guilherme; melhor-identificador.js busca exaustivamente identificador x operacao x lado; vence OR das ausentes com 1 bit por grupo (modo B), com provas curtas dos limites das outras | a3b9237813bb |
| 20 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Cores e descascar numa regra so': teste pedido pelo Guilherme das ideias 1+2; nao-cores-descascar.js mostra nivel 1 contra a fabrica ate n=16, mas a juncao de t Grotzsch exige nivel omega/2 | 0189d91e027e |
| 21 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta 'Proxima rodada da fabrica: theta de Lovasz': teste pedido pelo Guilherme; theta-lovasz.js derruba a juncao de Grotzsch (nivel 0,0,1 contra 1,2,3 das cores), com vao de cerca de 0.4 por copia e custo alto | 0ee3913ec617 |
