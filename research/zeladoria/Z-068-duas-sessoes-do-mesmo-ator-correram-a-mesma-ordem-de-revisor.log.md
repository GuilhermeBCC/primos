---
id: research.historico.zeladoria-z-068-duas-sessoes-do-mesmo-ator-correram-a-mesma-ordem-de-revisor
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-068-duas-sessoes-do-mesmo-ator-correram-a-mesma-ordem-de-revisor.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — Z-068-duas-sessoes-do-mesmo-ator-correram-a-mesma-ordem-de-revisor.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | T-176 | criacao | achado em T-176: duas sessoes do mesmo ator correram a mesma ordem de revisor-critico em T-176 e a segunda sobrescreveu o parecer da primeira: a lease de rodada nao contem disparo duplicado e revisao-critica.js so desvia para -r2 quando o arquivo ja existe | d4cef4483b5c |
| 2 | 2026-09-09 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-1: o conserto exige decidir escopo que uma rodada de ator unico nao pode decidir: a guarda de rodada Z-063 estava viva desde e00ba210 (2026-09-07 20:07) e o dano em T-176 aconteceu mesmo assim, porque ela devolve a MESMA ordem por escolha declarada em despertar.js linhas 385-387. As duas rotas de conserto se excluem - recusar a segunda sessao contradiz essa escolha e altera o contrato de DESPERTAR.md secao 7; tornar o caminho de escrita atomico nao a contradiz mas nao cobre edicao manual, que foi exatamente o caso medido (a segunda sessao nao chamou criar). Registrado em OP-690 com criterio de morte | ddb9e27cef88 |
