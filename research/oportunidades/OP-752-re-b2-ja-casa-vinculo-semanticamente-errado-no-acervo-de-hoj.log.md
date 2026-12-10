---
id: research.historico.oportunidades-op-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.md
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# Histórico — OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-17 | sistema | T-172, revisao de integracao (agente-1) | criacao | achado em T-172, revisao de integracao (agente-1): RE_B2 ja casa vinculo semanticamente errado no acervo de hoje: OP-751 cita 'Tarefa derivada: T-050' como exemplo ilustrativo (fora da secao Decisao) e RE_B2 le isso como carimbo real | 7337b3612d42 |
| 2 | 2026-09-17 | agente-1 | T-172, revisao de integracao | extensao | corpo preenchido apos a criacao: os campos Oportunidade/Por que vale/Custo estimado/Criterio de morte/Busca de duplicata estavam com placeholder <!-- --> e a ferramenta oportunidades.js criar so grava titulo e frontmatter, exigindo preenchimento manual antes da fila triar | 2ee506b45549 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: RE_B2 le exemplo fora da Decisao como vinculo; conserto pertence a T-191 que instala a regex; absorve OP-751 | f04378676695 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.js — revisor-integrador-enc-1210-C: node research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.js --modo=decisao contra o acervo vivo -> 91 OPs com vinculo, inexistentes [], vinculos['OP-751'] indefinido (OP-751 -> T-050 sumiu); --modo=texto (formula antiga) -> 94 OPs, OP-751: ['T-050'] e inexistentes [OP-856 -> T-901]. O recorte a secao Decisao pedido pela OP elimina o falso que ela mediu. Ressalva real: o modulo ainda esta so na outbox de T-191 (grep -rln RE_B2 fora de research/tarefas/T-* nao acha consumidor vivo, entao nao ha RE_B2 vivo lendo OP-751 -> T-050) e o braco .log.md ainda emite OP-752 -> T-050, que e a OP-855 (aberta), nao desta. Artefato produzido por agente-4 (T-191, concluida); encerrador distinto. | f60cbe243bcc |
