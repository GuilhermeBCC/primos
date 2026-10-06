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
| 5 | 2026-10-06 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-077/eventos/000069-tarefa-transicao.md — sub-agente-1-ar: git show 6c6e575e:research/tarefas/T-077/outbox/resultado.md \| sha256sum -> 4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae (criterio de morte da OP nao dispara: o digest real e esse, nao 790c23db); grep -c 4616be6a...2d31ae outbox/resultado.md -> 1 (errata datada da secao 0.8 publica o digest real ao lado do declarado, conserto nomeado pelo planejador); a reentrega de T-077 que a OP pedia foi concluida (evento de concluida desta rodada). Artefato produzido por agente-4 (evento 000069, 10a passagem); quem encerra e sub-agente-1-ar, distinto. Fica fora do escopo resolvido o mecanismo (nenhuma ferramenta confere digest declarado em motivo) e a correcao de premissa sobre propostas.md, que segue em OP-843 (aberta). | dfb02615791d |
