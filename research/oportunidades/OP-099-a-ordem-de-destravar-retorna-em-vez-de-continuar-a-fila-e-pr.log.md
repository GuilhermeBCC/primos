---
id: research.historico.oportunidades-op-099-a-ordem-de-destravar-retorna-em-vez-de-continuar-a-fila-e-pr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-099-a-ordem-de-destravar-retorna-em-vez-de-continuar-a-fila-e-pr.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-099-a-ordem-de-destravar-retorna-em-vez-de-continuar-a-fila-e-pr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-038 | criacao | achado em T-038: a ordem de destravar retorna em vez de continuar a fila, e prescreve uma transicao que tarefas.js recusa: 3 dos 4 atores param em T-038 com T-040, T-050 e 8 tarefas servveis atras | 9e8cda4be431 |
| 2 | 2026-08-15 | diretor | T-038 | correcao | corpo preenchido por agente-2 no papel diretor: medicao de selecionar() sobre os 4 atores, o return do ramo do muro, e o como que prescreve em_revisao -> bloqueada | 8eeb477739fd |
| 3 | 2026-08-15 | diretor | T-038 | correcao | precisao no item 3: tentativas.jsonl tem 3 linhas e 2 atores distintos, e --reservar repetido pelo mesmo ator acrescenta linha sem inflar a contagem | a9ddab190ff5 |
| 4 | 2026-08-15 | arquiteto | drenagem da fila | reclassificacao | item 1 do custo estimado aplicado em despertar.js: o ramo do muro recusa e continua (push em recusadas + continue) em vez de return, parando de esconder a fila; itens 2 e 3 deixados de fora por decisao; regressao em operacao.test.js; estado: encerrada | 6617007ca815 |
