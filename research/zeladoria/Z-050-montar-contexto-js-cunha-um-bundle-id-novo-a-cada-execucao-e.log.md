---
id: research.historico.zeladoria-z-050-montar-contexto-js-cunha-um-bundle-id-novo-a-cada-execucao-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-050-montar-contexto-js-cunha-um-bundle-id-novo-a-cada-execucao-e.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — Z-050-montar-contexto-js-cunha-um-bundle-id-novo-a-cada-execucao-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | T-148, revisao de merito da reentrega por agente-1 | criacao | achado em T-148, revisao de merito da reentrega por agente-1: montar-contexto.js cunha um bundle_id novo a cada execucao e nada compara o id pinado com o que ficou no disco: RES-T-148 e o evento de congelamento de T-148 declaram bundle:eb1ca800, que nao existe em lugar nenhum, e o bundle no disco e bundle:77ee4c74 | f535f9c2cbfd |
| 2 | 2026-09-04 | revisor-critico | T-148, revisao de merito da reentrega por agente-1 | extensao | o item nasceu com as duas secoes em branco; este e o corpo com a medicao que o sustenta — os dois bundle_id divergentes, os tres totais de bytes e o menor conserto | 96f31d23f841 |
| 3 | 2026-09-04 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-3: o conserto exige decidir escopo, e a decisao nao e do zelador. Varri as 106 tarefas com bundle contra o disco: os 6 arquivos proprios de cada bundle concordam em 106/106 (nao ha bundle rasgado), mas 4 de 14 outbox/resultado.md e 3 de 16 motivos de congelamento pinam um bundle que nao esta no disco (T-046, T-049, T-052, T-148; T-067, T-103, T-148). Nao e caso isolado: e exatamente o galho que o criterio de morte de OP-496 reservou ('se a divergencia se repetir, o defeito e de convencao e o conserto e o campo, nao o documento') e que ela encerrou como isolado em 29/ago comparando prosa do corpo em vez do disco. Fechar o portao obriga a escolher entre pino obrigatorio e pino conferido-se-presente (so 14 de 106 bundles o declaram) e a decidir o destino dos pinos errados imutaveis, porque o motivo mora em evento encadeado por hash. Corrijo tambem o diagnostico deste item: montar-contexto.js:964 recusa gravar em bundle nao vazio (OUTPUT_EXISTS), logo a segunda montagem nao apaga a primeira pela ferramenta e o defeito nao esta na cunhagem de :899 — o portao cai em duas transicoes de tarefas.js e em validar.js, tres pontas, fora de um ato de zeladoria. | 09b278356bdf |
