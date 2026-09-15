---
id: research.historico.oportunidades-op-604-o-abort-de-grep-i-f-tem-tres-assinaturas-134-pelo-shell-1536
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-604-o-abort-de-grep-i-f-tem-tres-assinaturas-134-pelo-shell-1536.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-604-o-abort-de-grep-i-f-tem-tres-assinaturas-134-pelo-shell-1536.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | T-150 (parecer de merito, agente-1) — proposta 4 do executor, confirmada | criacao | achado em T-150 (parecer de merito, agente-1) — proposta 4 do executor, confirmada: o abort de grep -i -F tem tres assinaturas (134 pelo shell, 1536 por spawnSync com stderr vazio, 0 sob pipe) e OP-598 so registra a primeira | b86675a7420b |
| 2 | 2026-09-04 | revisor-critico | T-150 (degrau de merito, agente-1) | extensao | corpo preenchido pelo revisor que confirmou a proposta do executor: a criacao grava so o esqueleto, e Oportunidade, Por que vale, Custo, Criterio de morte e Busca de duplicata foram escritas com a medicao reconferida por caminho proprio em RC-T-150 (o executor nao pode criar oportunidade, e quem confirma responde pelo corpo) | 4f73acd45b98 |
| 3 | 2026-09-15 | arquiteto | OP-604 | extensao | Fixtures confirmam recusa das assinaturas diretas mas nao recuperam status apagado pelo pipeline; registrar evidencia e lacuna do terceiro criterio impede encerramento indevido. | 6c8bd2220191 |
| 4 | 2026-09-15 | arquiteto | OP-604 | extensao | A lacuna do pipeline agora e prevenida na auditoria antes da execucao, com recusa CLI exit 2 e sem receita que conserve o pipe; testes distinguem operador de pipe literal e registram que o binario local nao reproduziu o abort historico. | 2abb2fb23ccc |
| 5 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/busca-literal.test.js — Assinaturas diretas com stderr vazio geram BUSCA_ABORTOU; pipeline e recusado antes de executar, inclusive na CLI exit 2. Dois testes OP-604 passam sem skip. OP-598 recebeu a extensao documental; auditoria historica OP-605 permanece separada. | 2bbc3c73bad5 |
