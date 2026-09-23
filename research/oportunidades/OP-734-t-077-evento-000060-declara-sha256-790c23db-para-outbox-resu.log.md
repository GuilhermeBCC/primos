---
id: research.historico.oportunidades-op-734-t-077-evento-000060-declara-sha256-790c23db-para-outbox-resu
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-734-t-077-evento-000060-declara-sha256-790c23db-para-outbox-resu.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-734-t-077-evento-000060-declara-sha256-790c23db-para-outbox-resu.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | T-077, evento research/tarefas/T-077/eventos/000060-tarefa-transicao.md (resultado_entregue, 9a passagem, ator agente-2, 2026-09-11T22:39:50.308Z) | criacao | achado em T-077, evento research/tarefas/T-077/eventos/000060-tarefa-transicao.md (resultado_entregue, 9a passagem, ator agente-2, 2026-09-11T22:39:50.308Z): T-077 evento 000060 declara sha256 790c23db para outbox/resultado.md apos a 9a passagem e o arquivo commitado tem sha256 4616be6a, divergencia que nenhuma ferramenta nem parecer confere | 6e0c57ffa82b |
| 2 | 2026-09-15 | revisor-integrador | T-077, sub-agente-3-t | extensao | corpo preenchido apos a criacao via CLI: secoes Oportunidade, Por que vale, Custo estimado, Criterio de morte e Busca de duplicata, com a medicao completa do digest divergente e as duas rotas de verificacao independentes (sha256sum/certutil e git show). | 26fb805e6cee |
| 3 | 2026-09-15 | revisor-integrador | T-077, sub-agente-3-t | extensao | acrescentada distincao contra OP-640 (familia vizinha, mas mecanismo diferente: la reescrita legitima pos-entrega, aqui digest ja nasceu errado na declaracao). | dd2b036dbe69 |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: hash errado no motivo do evento 000060 de T-077, que esta bloqueada por esta OP; conserto e a nota na reentrega de T-077 apos reescopo pelo diretor | a77e6a7cd26e |
