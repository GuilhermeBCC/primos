---
id: research.historico.zeladoria-z-057-o-controle-shuffle-de-res-t-105-nao-separa-a-multiplicidade-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-057-o-controle-shuffle-de-res-t-105-nao-separa-a-multiplicidade-.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — Z-057-o-controle-shuffle-de-res-t-105-nao-separa-a-multiplicidade-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | T-105 | criacao | achado em T-105: o controle shuffle de RES-T-105 nao separa a multiplicidade: em nenhum dos oito pontos o k real fica acima das 30 realizacoes embaralhadas, e qualquer conserto de retrospectiva.js que passe a acusar N estados publicara um N que o controle nao distingue do acaso | 6c0712b05d53 |
| 2 | 2026-09-07 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-1: roteado errado na origem, e a triagem mediu por que. agente-3 decidiu esta proposta em outbox/propostas.md de T-105 (2026-09-06) como encaminhada por 'oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra', com papel-alvo agente-cientifico declarado; o roteador rotaDoTitulo leu no titulo o unico token com extensao — retrospectiva.js, ferramenta do fluxo — e desviou para ca. RES-T-105 e alvo de ciencia, mas nao casa ARQUIVO_NO_TITULO, que exige extensao, entao a clausula do proprio roteador 'algum alvo de ciencia -> oportunidade' nunca rodou. O conteudo e ciencia por dois testes independentes do papel secao 2: (a) qual arquivo o conserto muda — nenhum, o ato e uma remedicao do controle de embaralhamento com M maior, nao uma edicao de ferramenta; (b) o item pede decidir se um resultado se sustenta, e o papel secao 5 diz que isso promove. Criada OP-643 com o corpo inteiro: medicao (30 seeds por ponto sobre a cadeia congelada af09e376, em nenhum dos oito pontos o k real fica acima das 30 realizacoes embaralhadas; 14/ago real k=4 contra max 4), o limite declarado (M=30 resolve p96,7 e portanto nada aqui sustenta afirmacao a p99 em nenhuma direcao), o criterio de morte (M>=1000, e antes reproduzir a tabela da secao 6 celula a celula sob M=30), e o que o colapso NAO derruba (a identidade do conjunto contra o top-1, que e o criterio de morte de T-105 e nao e questao de contagem). O defeito do roteador nao vai junto: o conserto dele muda research/ferramentas/oportunidades.js, que e desta fila, e esta em Z-058. | eea1785d1960 |
