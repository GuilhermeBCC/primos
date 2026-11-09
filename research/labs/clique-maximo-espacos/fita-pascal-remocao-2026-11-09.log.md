---
id: research.historico.labs-clique-maximo-espacos-fita-pascal-remocao-2026-11-09
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/fita-pascal-remocao-2026-11-09.md
criado_em: 2026-11-09
atualizado_em: 2026-11-09
---

# Histórico — fita-pascal-remocao-2026-11-09.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: fita binária de cliques em linha de Pascal, relação cheia × sem aresta | criacao | registra a relação posicional (zeros = cópia de K_{n-2}) e a fatorada (1+2x)(1+x)^(n-2), conferidas até n=12 | 6a1ea3eee214 |
| 2 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: remova mais uma aresta e confira as relações | extensao | §4: segunda aresta nos dois casos (se tocam / não); zeros novos são cópia da fita removida menor ou da cheia K_{n-3}; polinômios (1+2x)²(1+x)^(n-4) e (1+3x+x²)(1+x)^(n-3) conferidos em todos os pares até n=10 | 60e6ccaccef8 |
| 3 | 2026-11-09 | arquiteto | pergunta do Guilherme em chat: dá para representar qualquer grafo como polinômio? | extensao | §5: polinômio por vértice devolve o grafo; P_G fatora pelos pedaços conexos das ausentes; conferido em todos os 2131019 grafos rotulados até n=7; P4 x estrela mostra que uma variável não basta | 4b078ca5cb83 |
| 4 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: isomorfos têm o mesmo polinômio? aprofundar | extensao | §6: oito invariantes polinomiais medidos por classe até n=9; só o enraizado I8 separa tudo, também nas 12005168 classes de n=10 (crivo com controle positivo) e nos quadrados latinos de ordem 5; relações I6≡I3 e I8≡(I7, baralho) provadas; hipótese de completude aberta, OP-971 | a5e7c540d7a2 |
| 5 | 2026-11-09 | arquiteto | revisão do próprio §6 | correcao | o controle positivo apontava para arquivo do scratchpad, fora do repositório; passa a citar experimentos/i8-controle.js, regenerável | b61fe5758534 |
| 6 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: busca a literatura agora | extensao | §7: Makowsky-Rakita 2019 lido pp.1-6 confirma I1/I2 fracamente distinguidores; dedução de que a contagem deles não alcança I7/I8; reconstrução por baralho só por resumo de busca; nenhuma fonte sobre I7/I8 achada em 4 buscas | 7ce57c5f142a |
| 7 | 2026-11-09 | arquiteto | revisão do próprio §7 | correcao | a cota de polinômios possíveis de I7 estava 2^O(n³); a conta (n+1)(C(n,2)+1) coeficientes de n bits dá 2^O(n⁴); a conclusão não muda | 71aae2f8ca5f |
| 8 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: mais evidência sobre I8 sempre funcionar | correcao | §8: I8 separa Chang×T(8) e SRGs, mas amostras regulares n=12..18 acham pares com I8 igual e não isomorfos; par 1 (n=12, 4-regular) tem polinômio característico diferente, refutação sem busca; §6 marca a hipótese como refutada | fb14e5043154 |
| 9 | 2026-11-09 | arquiteto | perguntas do Guilherme em chat: explorar os limites; quanto de polinômios se aplica a grafos | extensao | §9: dicionário (derivadas, P(-1), produto, raízes) conferido em todas as classes até n=8, com voltas que falham; I9 (raiz em pares) separa os 19 contraexemplos do I8 e não empata em amostras regulares até n=20 | d7f5ea1b1807 |
| 10 | 2026-11-09 | arquiteto | revisão do próprio §9c | correcao | 'I8 em 12' afirmava o menor empate sem varrer n=11 inteiro; passa a dizer 12 ou 11, como no §8b | 0f34f5d64218 |
| 11 | 2026-11-09 | arquiteto | pergunta do Guilherme em chat: isso está na literatura? | extensao | §9d: pergunta do Guilherme se o dicionário está na literatura; derivadas 1 e 2, P(-1), produto, raízes já publicados; fórmula de todo k não achada (arXiv:2205.08133 só até k=3 com restrição); a volta é o problema aberto de polinômios equivalentes/únicos | e3d5a61949a6 |
| 12 | 2026-11-09 | arquiteto | pedido do Guilherme em chat: consolide em um documento | extensao | aponta que o consolidado polinomio-de-cliques-consolidado-2026-11-09.md junta §1-§9d e continua com a volta | e3d5a61949a6 |
| 13 | 2026-11-09 | arquiteto | revisão do próprio registro | correcao | grava o ponteiro para o consolidado no topo da nota; a entrada 12 foi registrada antes do texto entrar | d8d4b57eb810 |
