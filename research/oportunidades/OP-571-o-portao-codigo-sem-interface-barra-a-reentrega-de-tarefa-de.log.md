---
id: research.historico.oportunidades-op-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | T-123 | criacao | achado em T-123: o portao CODIGO_SEM_INTERFACE barra a REENTREGA de tarefa devolvida por defeito de texto, e exige reescrever .js cujo sha256 ja foi publicado e verificado — contra o proprio comentario dele e contra o papel 9.1 | 7e903de8ada1 |
| 2 | 2026-09-02 | agente-cientifico | T-123 | extensao | corpo preenchido: a oportunidade nasceu so com o titulo, e o achado so roteia se trouxer as duas datas medidas (entrega original 2026-08-31T20:08:07Z contra portao em 2026-09-01T03:02:18Z, commit 441b5ea2), os tres desenhos de conserto possiveis e o criterio de morte que a faria falhar | 1e379d1d8ae4 |
| 3 | 2026-09-03 | diretor | oportunidades.js encerrar | reclassificacao | Implementado opcao 1 (tarefas.js): reentrega depois de devolvida pula CODIGO_SEM_INTERFACE so no .js byte-identico ao digest gravado na propria devolucao. Testado (3 rodadas de node test/run.js, 281/281). Mecanismo e prospectivo: T-123 nao se beneficia retroativamente porque seu evento de devolucao (000010) e anterior ao campo novo. | 52faff5842d6 |
| 4 | 2026-09-03 | diretor | OP-571, conserto real em 2026-09-03 | extensao | Preenchida a secao Decisao com o que foi implementado, os testes rodados e o achado negativo sobre T-123 (mecanismo e prospectivo, nao retroativo) | d3b5c540d5c7 |
