---
id: research.historico.oportunidades-op-017-preparar-linhagem-js-escreve-fora-de-outbox-e-nenhum-papel-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-017-preparar-linhagem-js-escreve-fora-de-outbox-e-nenhum-papel-d.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-017-preparar-linhagem-js-escreve-fora-de-outbox-e-nenhum-papel-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | montador-contexto | manual | criacao | montagem de T-002 bloqueada: preparar-linhagem.js escreve fora de qualquer outbox e nenhum dos 7 papeis do fluxo tem autoridade para roda-lo | 3508df0e78eb |
| 2 | 2026-08-12 | arquiteto | decisao do dono | extensao | dono decidiu a rota (a): a ferramenta foi partida em preparar (executor, na outbox) e aplicar (integrador, com reverificacao de procedencia), destravando as tarefas de linhagem sem afrouxar a regra de escrita | adddc5550619 |
| 3 | 2026-08-12 | arquiteto | correcao de estado | correcao | estado corrigido de em_tarefa para encerrada: nao ha tarefa para esta oportunidade, o conserto foi aplicado direto na ferramenta e na norma, e em_tarefa afirmaria uma tarefa que nao existe | 9bb36bcc35a0 |
