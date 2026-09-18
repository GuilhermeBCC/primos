---
id: research.historico.zeladoria-z-076-evento-imutavel-de-t-179-000004-carrega-o-texto-literal-wiki
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-076-evento-imutavel-de-t-179-000004-carrega-o-texto-literal-wiki.md
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# Histórico — Z-076-evento-imutavel-de-t-179-000004-carrega-o-texto-literal-wiki.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-17 | sistema | T-179 (montagem por agente-1) | criacao | achado em T-179 (montagem por agente-1): evento imutavel de T-179 (000004) carrega o texto literal [[wikilink]] em prosa e falha para sempre em validar.js, sem canal de correcao para evento ja escrito | 99f1b0f8402a |
| 2 | 2026-09-17 | agente-1 | Z-076 (mesma rodada) | correcao | o titulo (H1) de Z-076.md repetia o texto literal sem crase, entao o proprio item novo caia na mesma falha que descrevia (`validar.js` acusando `Wikilink nao resolvido` nele mesmo); title reescrito com o trecho entre crases. Esta linha de historico, por sua vez, tambem carrega o literal sem crase por descrever a entrada 1 verbatim — o mesmo efeito de cauda que o item relata, e nao tento mascarar aqui porque append-only impede reescrever a entrada 1 | 5fc6c001399c |
| 3 | 2026-09-17 | zelador | zeladoria.js promover | reclassificacao | promovido por agente-3: conserto exige mudar escopo de validar.js (isentar research/tarefas/*/eventos/** da varredura de wikilink) ou registrar excecao permanente de norma; nenhuma das duas cabe num ato de zeladoria | 6db996f1e03d |
