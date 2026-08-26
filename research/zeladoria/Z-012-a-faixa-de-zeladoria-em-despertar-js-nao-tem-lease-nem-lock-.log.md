---
id: research.historico.zeladoria-z-012-a-faixa-de-zeladoria-em-despertar-js-nao-tem-lease-nem-lock-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-012-a-faixa-de-zeladoria-em-despertar-js-nao-tem-lease-nem-lock-.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-012-a-faixa-de-zeladoria-em-despertar-js-nao-tem-lease-nem-lock-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | rodada de zelador de agente-1 em 2026-08-26 | criacao | achado em rodada de zelador de agente-1 em 2026-08-26: a faixa de zeladoria em despertar.js nao tem lease nem lock de rodada: tres zeladores concorrentes drenaram a mesma fila em 2026-08-26 e a promocao duplicada de Z-011 gerou OP-475 e OP-476 com o mesmo achado | f7bdc74f8a6c |
| 2 | 2026-08-26 | zelador | rodada de zelador de agente-1 em 2026-08-26 | extensao | corpo preenchido no ato da criacao: o achado nasceu da propria rodada que o mede, e sem as linhas do ledger (eventos 9-11) e os dois efeitos medidos (OP-475/OP-476 duplicadas, Z-010 consertado por um ator e assinado por outro) o titulo sozinho nao permite decidir se vale consertar | 98df75020b69 |
| 3 | 2026-08-26 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-3: a leitura mediu que nao existe menor conserto de um ato: acquireLease e async e selecionar() e sincrona com 40 chamadas sincronas em operacao.test.js, e a rota alternativa fecha so metade do dano. Escolher entre as duas rotas e escrever contrato de trabalho, que e do planejador. Medicao nova registrada em OP-477. | 363c101aa740 |
