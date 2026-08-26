---
id: research.historico.zeladoria-z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-006-o-portao-de-bloqueio-le-so-a-ultima-causa-com-reverse-find-e.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | OP-422 | criacao | achado em OP-422: o portao de bloqueio le so a ultima causa com reverse().find e nao cobre tarefa com varias causas abertas | 21160b639097 |
| 2 | 2026-08-26 | sistema | migracao-op-para-zeladoria | correcao | corpo preenchido com o achado migrado da oportunidade de origem: o item nasce com o que esta errado e o menor conserto ja escritos, para que a triagem nao precise reler a oportunidade | 3e5eed287737 |
| 3 | 2026-08-26 | sistema | migracao-op-para-zeladoria | correcao | a entrada anterior foi registrada ANTES de a mudanca acontecer: o script que reescrevia o wikilink abortou por erro de sintaxe e o registro rodou assim mesmo. Esta entrada carrega o digest do arquivo ja com o caminho completo | 842834b037ff |
| 4 | 2026-08-26 | zelador | zeladoria.js-resolver | reclassificacao | item fechado pelo zelador: o estado e o ator de fechamento foram gravados no documento e a ferramenta so registrava no ledger, entao o preflight acusava mudanca fora do protocolo | 7fa6343abdff |
