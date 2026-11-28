---
id: research.historico.labs-clique-maximo-espacos-peneira-indice-2026-11-03
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/peneira-indice-2026-11-03.md
criado_em: 2026-11-03
atualizado_em: 2026-11-03
---

# Histórico — peneira-indice-2026-11-03.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | criacao | algoritmo do Guilherme: peneira de bits na ordem do indice (combToIndex por tamanho), apaga por aresta ausente em trechos seguidos com inicio por hockey stick, primeiro 1 do fim e o clique maximo; conferido em todos os grafos de 5 e 6 vertices e 640 sorteados; custo exponencial contra BK; saida de experimentos/peneira-indice.js | 0d06806e9581 |
| 2 | 2026-11-03 | arquiteto | ordem do dono em chat, 2026-11-03 | extensao | ideia do Guilherme: apagar sem repetir tirando vertices ja ligados por ausente anterior (1 3 3 1 -> 1 2 1); vale quando a ausente anterior toca u ou v, falta proibir ausente anterior inteira dentro de W; regra exata da linha = contagem de cliques do subproblema; saida de experimentos/remocao-sem-repeticao.js | 273c370603cb |
| 3 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | pergunta do Guilherme sobre a fita de bits: reexecucao de experimentos/peneira-indice.js confirma os numeros; liga a camada L4 ao tabuleiro G4 e a regra EXATA ao metodo AUSENTES de representacoes-4-cliques.js | 0002a2067092 |
| 4 | 2026-11-28 | arquiteto | ordem do dono em chat, 2026-11-28 | extensao | pedido do Guilherme: juntar dobra, indice e poda; dobra descendo da indice em O(1) (formula conferida em 1981/1981), poda por clique corta o maximo de 37945295 para 8532 passos em n=26 mas perde do BK pivo+cores (2347); varredura da cadeia vira o gargalo (ate 2097152 palavras); saida de experimentos/dobra-indice-poda.js | 25a9a5405082 |
