---
id: research.historico.labs-clique-maximo-espacos-zona-intermediaria-2026-11-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/zona-intermediaria-2026-11-07.md
criado_em: 2026-11-07
atualizado_em: 2026-11-07
---

# Histórico — zona-intermediaria-2026-11-07.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-07 | arquiteto | ordem do dono em chat, 2026-11-07 | criacao | ideia do Guilherme: grupos que deixam de ser clique de G ficam numa zona intermediaria, fila dos proximos cliques do complemento; prova curta + conferencia exaustiva n=5,6 (0 falhas) e minimo de 2 trios fora do meio em n=6; saida de experimentos/zona-intermediaria.js | 8c736f646db5 |
| 2 | 2026-11-07 | arquiteto | ordem do dono em chat, 2026-11-07 | extensao | pedido do Guilherme: medir se a zona cinzenta ajuda nos algoritmos do lab; poda \|P\|-ceil(a/D) no BK de bk-poda-teto.js perde para cores no maximo de passos em toda amostra; junto com cores corta nos (149->112 em denso 30) mas custa mais passos; saida de experimentos/zona-cinzenta-poda.js | c76db3b4bc07 |
| 3 | 2026-11-07 | arquiteto | ordem do dono em chat, 2026-11-07 | extensao | pedido do Guilherme: todas as remocoes a partir de K5 (e K6) com contagem por zona atualizada; a zona cinzenta inteira determina a classe de isomorfismo exceto K_n vs vazio (n=5,6), mas custa 2^n numeros e pedacos pequenos ficam ambiguos em n=6; piso a=1 nunca falha; saida de experimentos/zona-cinzenta-k5.js | 1ac84bbd683c |
| 4 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme (seguir): fatias polinomiais da zona cinzenta; k=3 = (m, soma C(d,2), triangulos das ausentes); k=3+4 decide omega em todo n=6,7 e falha em n=8,9 (amostra); pares ambiguos tem mesmos numeros e cobertura diferente; saida de experimentos/zona-cinzenta-fatias.js | 38bfcbb350ea |
| 5 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme (seguir): fatia + cobertura gulosa e emparelhamento guloso; fatia3+cob decide todo n=6, mas a regra n-cob sozinha acerta 93-95% e supera a consulta fatia3+cob em n=8,9; nenhuma combinacao fecha n=9; saida de experimentos/zona-cinzenta-fatias.js | 51343a8a5841 |
| 6 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme (seguir): pior caso da cobertura gulosa; erro max 2 em todo n=7, mas na familia bipartida montada o erro cresce sem limite (k=200: omega real 898, regra 200); os 93-95% da secao 7 eram media; saida de experimentos/cobertura-gulosa-pior-caso.js | 63ccdd1ae75c |
| 7 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme: prever antes de remover uv o que entra na zona cinzenta e no oposto; regra: cliques de C=N(u)^N(v) saem de G, independentes de M (nao-vizinhos comuns) entram no oposto; prova curta + 0 falhas em todo n=5,6 e amostras n=7,9; prever tudo custa um clique em C; saida de experimentos/remocao-previsao-zonas.js | b8cad4fe4234 |
| 8 | 2026-11-10 | arquiteto | chat 2026-11-10; subagentes Opus | extensao | Pedido do Guilherme de juntar a zona cinzenta a pesquisa dos polinomios: novo §10 registra que a zona cinzenta e o I7 reindexado, a regra de remocao de aresta para a tabela inteira (R1, R2, nao local) e a medicao do piso de Moon-Moser contra a cobertura gulosa (perde no regime denso). | 105ab4fa0127 |
| 9 | 2026-12-03 | arquiteto | ordem do dono em chat, 2026-12-03 | extensao | pergunta do Guilherme: zona cinzenta sai em tempo polinomial e da o clique maximo? lista e exponencial; contar uma camada K com K na entrada decide k-clique (reducao por juncao com K_t, provada e conferida 0 falhas n=4..6); recursao pela regra da secao 9 acerta omega mas usa mais nos que o BK (K_20-emp: 13055 contra 2047); instrumento por AGENTS 2.13; saida de experimentos/zona-cinzenta-clique.js | b6aa5181989a |
| 10 | 2026-12-03 | arquiteto | ordem do dono em chat, 2026-12-03 | extensao | pedido do Guilherme: hipoteses para achar a zona cinzenta em tempo polinomial; H1 simetria G/Gbarra provada, H2 amostragem acerta g_k (erro 1.5e-6) sem ver cliques, H3 arvore e H4 cobertura pequena polinomiais e conferidas (0 falhas), H5 cai pela literatura, H6 e H7 abertas; precedente Jerrum-Meeks achado depois, OP-1058; saida de experimentos/zona-cinzenta-hipoteses.js | f00eb0bf513f |
