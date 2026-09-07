---
id: research.historico.zeladoria-z-061-despertar-js-tentativasdavisitacorrente-delimita-a-visita-pe
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-061-despertar-js-tentativasdavisitacorrente-delimita-a-visita-pe.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — Z-061-despertar-js-tentativasdavisitacorrente-delimita-a-visita-pe.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-078 (despertar de sub-agente-1-ab em 2026-09-07, ordem null por montagem em curso de agente-1) | criacao | achado em T-078 (despertar de sub-agente-1-ab em 2026-09-07, ordem null por montagem em curso de agente-1): despertar.js: tentativasDaVisitaCorrente delimita a visita pela linha vizinha de outro estado e nao pelo evento que entrou no estado, entao as 8 tentativas de T-078 (todas em montando_contexto, 3 visitas, 13 dias) contam como uma so visita: barrados=3 e bateram=4 contra ATORES_ANTES_DE_ESCALAR=2 | 5bc0d89eeca4 |
| 2 | 2026-09-07 | sistema | T-078 (sub-agente-1-ab) | correcao | corpo preenchido no mesmo ato: medicao de T-078 (8 tentativas, 3 visitas, 13 dias), reproducao verbatim de despertar.js:433-457, vinculo com o conserto de OP-268 e as duas saidas do menor conserto | aec58c13ea91 |
| 3 | 2026-09-07 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-2: as duas rotas do menor conserto (podar na transicao / carimbar a linha) obrigam a decidir o que fazer com as tentativas ja gravadas sem timestamp, e a decisao muda o muro de toda tarefa viva de uma vez: manter as linhas preserva o defeito onde ele foi medido (T-078), descarta-las zera bateram/barrados no repositorio inteiro. Decidir escopo desse alcance esta fora do zelador (papel §3). Confirmado por sonda read-only: barrados=3, bateram=4 sobre 3 visitas provadas pelos eventos 000003/000007/000010 | f050b6a93dc4 |
