---
id: research.historico.oportunidades-op-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | Z-055 (RC-T-108) | criacao | achado em Z-055 (RC-T-108): em_revisao -> falhou fecha terminal com quorum de um: medido por --dry-run que agente-3, unico juiz de merito de T-108 (evento 000015), recebe ok:true, porque a guarda de quorum de tarefas.js alcanca so concluida e devolvida | d42d1ca69f54 |
| 2 | 2026-09-06 | zelador | Z-055 | correcao | corpo preenchido por agente-1 ao promover Z-055: medicao por dry-run em T-108 (executor barrado, juiz de merito ok:true), a contradicao entre os dois comentarios de tarefas.js sobre quem atravessa falhou, e a busca de duplicata contra OP-362, OP-406 e OP-469 | ddefd4afff8b |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: em_revisao -> falhou fecha terminal com quorum de um; conserto na guarda de tarefas.js | 0885cddc8de1 |
| 4 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-200; sem esta marca a oportunidade voltaria a ser candidata | a4b7a0061cb8 |
| 5 | 2026-10-08 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-200 chegou a 'concluida' sem resolver OP-639: agente-1: T-200 concluida como inconclusivo R2 (evento 000020); a copia tarefas.js ff8090b9 da QUORUM_INSUFICIENTE ao juiz de merito em falhou e cancelada a partir de em_revisao e em_conformidade (sondas S4-S9), mas ficou so na outbox: sha256sum research/ferramentas/tarefas.js segue 0a58e4cc, e o caminho em dois passos por bloqueada sobrevive tambem na copia (OP-862); instalacao sem tarefa, registrada em OP-865 | 448d13e6ab44 |
