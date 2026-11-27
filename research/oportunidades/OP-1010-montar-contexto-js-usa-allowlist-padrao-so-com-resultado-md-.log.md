---
id: research.historico.oportunidades-op-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-.md
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# Histórico — OP-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-26 | sistema | T-301 | criacao | achado em T-301: montar-contexto.js usa allowlist padrao so com resultado.md e ignora prova.md e evidencia.md pedidos pelo contrato | 5568c7ff6c23 |
| 2 | 2026-11-27 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-305/outbox/tabelas/montar-contexto.diff.txt — integrador-t305: node test/run.js apos aplicar os 5 diffs de T-305 -> tests 557 pass 549 fail 0 skipped 8 exit 0; npm run research:preflight exit 0; artefato produzido por executor-t305 (research/tarefas/T-305/outbox/tabelas/montar-contexto.diff.txt, aplicado em research/ferramentas/montar-contexto.js, funcao saidasDoContrato). Ressalva: o filtro que reserva MANIFESTO.md e sensivel a caixa e o contrato pode liberar nome que manda nao entregar (RC-T-305 achados 1 e 2), conserto posterior em Z-108; nomes derivados sao so opcionais. | f35f98cd6818 |
| 3 | 2026-11-27 | revisor-integrador | T-307 | correcao | 2026-11-27, integrador-t307: encerrada a partir de aberta, aresta que a secao 5 de oportunidades.md nao escrevia; RC-T-307 achados 1 e 2 (nao ha comando aceitar; create nao liga OP a tarefa, Z-109) explicam por que o caminho aberta->aceita nao existia por ferramenta. Pela leitura C (OP-1018 Decisao, T-307 concluida) a aresta aberta->encerrada passou a ser escrita, so para revisor-integrador com as tres provas. Estado mantido, sem aceita retroativa. Criterio da propria OP reconferido por comando meu: node test/run.js (558 tests, 550 pass, 0 fail, 8 skipped; zero linhas com a marca de falha) com os testes 'OP-1010 saidasDoContrato' e 'OP-1010 planContext e bundle' passando, e nenhum teste de tarefa existente reprovado; nao rodei varredura propria sobre todas as tarefas existentes. | f35f98cd6818 |
