---
id: research.historico.oportunidades-op-552-a-ordem-de-escalada-por-esgotamento-em-degrau-de-veredito-cr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-552-a-ordem-de-escalada-por-esgotamento-em-degrau-de-veredito-cr.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-552-a-ordem-de-escalada-por-esgotamento-em-degrau-de-veredito-cr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-120 (ordem de escalada por esgotamento, agente-3, 2026-09-01) | criacao | achado em T-120 (ordem de escalada por esgotamento, agente-3, 2026-09-01): a ordem de escalada por esgotamento em degrau de veredito cria, no proprio --reservar do pai, uma lease_veredito em nome do pai, e essa lease e o que recusa o subator que a mesma ordem manda cunhar: em T-120 a lease 7f8897c9 nasceu 12:18:05.154Z para agente-3 e o despertar de sub-agente-3-g as 12:19:10Z devolveu ordem null com 'veredito em curso por agente-3' | 29c2ae2f4832 |
| 2 | 2026-09-01 | diretor | T-120 rodada agente-3 2026-09-01 | extensao | preenchido o corpo da oportunidade recem-criada: medicao da colisao entre a lease_veredito cunhada pelo --reservar do pai e o despertar do subator com --tarefa, leitura de despertar.js, criterio de morte e busca de duplicata | 51403d293bd1 |
| 3 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | conserto real: despertar.js exclui tipo_ordem escalada_esgotamento da cunhagem de lease de veredito, que antes recusava o subator que a propria ordem mandava cunhar; reproduzido o defeito com git stash antes do conserto, 2 testes novos cobrem os dois lados do criterio de morte | 5ead08a345b8 |
