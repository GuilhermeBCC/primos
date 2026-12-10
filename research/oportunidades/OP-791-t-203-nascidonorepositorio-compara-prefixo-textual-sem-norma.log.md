---
id: research.historico.oportunidades-op-791-t-203-nascidonorepositorio-compara-prefixo-textual-sem-norma
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-791-t-203-nascidonorepositorio-compara-prefixo-textual-sem-norma.md
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# Histórico — OP-791-t-203-nascidonorepositorio-compara-prefixo-textual-sem-norma.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-25 | sistema | T-203 (parecer de merito de agente-2) | criacao | achado em T-203 (parecer de merito de agente-2): T-203: nascidoNoRepositorio compara prefixo textual sem normalizar; './research/...' e 'Research/...' congelam caminho de research/ sem linha em propriedade.md com origem repositorio (criterio de morte b) | 620a5435fd88 |
| 2 | 2026-09-25 | revisor-critico | T-203 | correcao | corpo preenchido pelo revisor-critico agente-2 com a medicao do script de ataque e o criterio de morte do conserto | 147157d4dd6d |
| 3 | 2026-10-01 | planejador | triagem por planejador-g1, ordem do dono 2026-10-01 | reclassificacao | triada por planejador-g1; aceita sem tarefa: causa do bloqueio de T-203; o caminho e reescopo de T-203 pelo diretor | 92fdf203b106 |
| 4 | 2026-10-08 | arquiteto | conformidade de T-203 por agente-7, 2026-10-08 | extensao | Conserto de T-203 (concluida com tres atores: agente-5, agente-6, agente-7) instalado pelo arquiteto em research/ferramentas/montar-contexto.js em 2026-10-08: a base viva tinha sha256 c0b00150, igual a declarada na entrega, e foi trocada pela copia de outbox/codigo. Depois da troca: npm test 385 tests, 377 pass, 0 fail; T203_VERSAO=depois ataque 17 pass 0 fail e casos 12 pass 0 fail; preflight PASSOU 7508. A OP fica para o integrador mover; a instalacao era o que faltava segundo o relato de conformidade | 92fdf203b106 |
| 5 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-203/outbox/codigo/montar-contexto-t203-ataque.test.js — revisor-integrador-enc-1210-C: cd research/tarefas/T-203/outbox/codigo; T203_VERSAO=antes node --test montar-contexto-t203-ataque.test.js (contra o research/ferramentas/montar-contexto.js vivo, que tem o conserto instalado em 2026-10-08) -> 12 de 12 ataques passam (./research/..., Research/..., ./fontes-legadas, Fontes-Legadas, .GIT/config, research/./... e variantes) e 14 de 17 no total; as 3 falhas sao os controles AGENTS.md, test/run.js e artigos/research/nota.md, que asseveram o comportamento pre-conserto e por isso falham agora; T203_VERSAO=depois (copia da outbox) -> 17 pass 0 fail. Nenhum dos disfarces congela arquivo com origem repositorio: criterio de morte da OP nao disparou. Artefato produzido por agente-5 (executor de T-203), instalado pelo arquiteto; encerrador distinto. | e2a3a16807c5 |
