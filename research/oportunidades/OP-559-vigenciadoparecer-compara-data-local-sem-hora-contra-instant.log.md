---
id: research.historico.oportunidades-op-559-vigenciadoparecer-compara-data-local-sem-hora-contra-instant
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-559-vigenciadoparecer-compara-data-local-sem-hora-contra-instant.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-559-vigenciadoparecer-compara-data-local-sem-hora-contra-instant.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-131, revisao de merito (agente-2, 2026-09-01) | criacao | achado em T-131, revisao de merito (agente-2, 2026-09-01): vigenciaDoParecer compara data LOCAL sem hora contra instante UTC do evento: a janela de dia inteiro de Z-026 fica curta pelo offset do fuso, e 5 dos 15 pareceres hoje marcados ANTERIOR foram provadamente escritos DEPOIS da entrega — T-131 e um deles, e por isso esta ordem de revisor-critico foi servida sobre uma entrega byte a byte identica a que RC-T-131-r2 ja julgou | 693764ce32c3 |
| 2 | 2026-09-01 | arquiteto | manual | correcao | corpo preenchido na criacao: medicao dos 5 falsos ANTERIOR no acervo, custo das duas correcoes, criterio de morte em tres ramos e busca de duplicata contra OP-244/OP-551/Z-026 | 552d8da173ee |
| 3 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | vigenciaDoParecer agora compara instante contra instante: revisao-critica.js grava carimbo completo com offset, e o acervo legado data-sem-hora usa o commit git real do parecer como fonte | 4686aaa79c3a |
| 4 | 2026-09-01 | planejador | OP-559, conserto real em 2026-09-01 | extensao | Decisao detalhada apos o encerramento, com medicao do conserto e criterio de morte conferido | 65a1ef521e6e |
