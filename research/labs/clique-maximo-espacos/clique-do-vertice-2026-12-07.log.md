---
id: research.historico.labs-clique-maximo-espacos-clique-do-vertice-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/clique-do-vertice-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — clique-do-vertice-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | pedido do Guilherme em chat, 2026-12-07 | criacao | Registra a primeira parte do pedido do Guilherme (2026-12-07): ler o clique maximo de um vertice pelos valores das arestas dele (omega_v, M_v, H_v, nucleo, leitura direta quando M_v=1 e descida quando M_v>1), conferida contra forca bruta em 1889 vertices, e o custo contra enumerar G[N(v)] uma vez, que e o ponto de partida da segunda parte (encurtar). Nota nova e nao secao do estudo de 2026-12-03 porque a pergunta mudou de efeito da aresta para achar o clique. | 7fe3c079b11a |
| 2 | 2026-12-07 | arquiteto | pedido do Guilherme em chat, 2026-12-07 | extensao | Acrescenta a §8 a pedido do Guilherme (2026-12-07, 'Sim, comecar'): primeira parte de encurtar a leitura. Enumeracao unica de G[N(v)] (E1) e a mesma com cota de coloracao so no topo (E2) dao os mesmos omega_v, h(w), M_v e clique que a leitura da §1, com zero erros nas 8 familias; E1 usa de 0.0945 a 0.6078 dos nos, e E2 chega a 175.8 vezes mais rapido em G(24,0.9). A ordem por grau (E3) nao ajudou e fica registrada para ninguem refazer. | 0c8796d76c0b |
| 3 | 2026-12-07 | arquiteto | conferencia do proprio arquiteto, 2026-12-07 | correcao | Corrige a §8b: a primeira versao dizia que E1 so ganha de E2 no esparso, mas pela coluna tempo_us E1 tambem e mais rapido em G(24,0.5) e no Paley(29), e empata em G(30,0.5); a regra pratica passa a ser E1 ate densidade 0.5 e E2 de 0.7 para cima. Tambem precisa que E3 colore igual a E2 no Paley(29). | 6ab12c2f720c |
| 4 | 2026-12-08 | arquiteto | pedido do Guilherme em chat, 2026-12-08 | extensao | Acrescenta a §9 a pedido do Guilherme (2026-12-08, 'Sim, atalho 3'): ler os valores de todos os vertices de uma vez. Prop. 4: todo clique de tamanho omega_v com v e maximal, entao basta listar os maximais (Bron-Kerbosch com pivo, T2, e com cota de cores, T3). Zero erros nas 9 familias; enumerar todos os cliques uma vez (T1) nao encurta, porque a repeticao vira atualizacao; T2/T3 ganham de 1.4 a 4.5 vezes da melhor leitura vertice a vertice do meio para cima. | 5f706b9313e6 |
| 5 | 2026-12-08 | arquiteto | conferencia do proprio arquiteto, 2026-12-08 | correcao | Marca como hipotese, na §9b item 4, a frase de que os maximais do Paley(29) sao quase todos do mesmo tamanho: ela nao saiu de nenhuma medida desta sessao. | 007998c61810 |
| 6 | 2026-12-09 | arquiteto | pedido do Guilherme em chat, 2026-12-09 | extensao | Acrescenta a §10 a pedido do Guilherme (2026-12-09, 'Sim, DIMACS'): leitura de todos os vertices com conjunto de bits longo em 7 instancias DIMACS geradas por formula (hamming, johnson; arestas e omega batem com a tabela citada de memoria) e em pedacos de C1000.9. T3 e o metodo que escala (16.2 a 102.5 vezes POR-E2 no denso); T2 desaba onde ha muito mais maximais que maximos, o que corrige a regra pratica da §9; controle exato 13!! = 135135 no johnson16-2-4. Outras familias DIMACS nao estao no repositorio e pedem download autorizado. | f8a903afbb62 |
| 7 | 2026-12-09 | arquiteto | conferencia do proprio arquiteto, 2026-12-09 | correcao | Corrige duas frases da §10 conferidas contra a saida: o find achou 4 arquivos em primos/ e mais uma copia em primos-teste-arq (nao 4 contando as vizinhas); e o ganho de 16.2 a 102.5 de T3 sobre POR-E2 vale acima de densidade 0.6 exceto no johnson16-2-4, que deu 3.3. | 79a30beaa96f |
| 8 | 2026-12-09 | arquiteto | pedido do Guilherme em chat, 2026-12-09 | extensao | Acrescenta a §11 a pedido do Guilherme (2026-12-09, 'Sim, baixar'): a leitura de todos os vertices em cinco instancias DIMACS baixadas da COLOR04 (C125.9, brock200_2, brock200_4, keller4, p_hat300-1). Os omega medidos batem com os declarados; nos dois brock os vertices do topo sao exatamente o clique escondido do cabecalho, com M_v = 1; T3 e o mais rapido nas cinco (3.3 a 11.3 vezes POR-E2), o que refina a regra da §10 para o esparso. O san200_0.7_1 deu 404 na COLOR04 e nao foi buscado em outra fonte. | da90984df96c |
