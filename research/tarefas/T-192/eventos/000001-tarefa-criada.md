---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-23T19:02:28.546Z
atualizado_em: 2026-09-23T19:02:28.546Z
id: c840501c-a6cd-4195-957e-6e5378882bde
evento_id: c840501c-a6cd-4195-957e-6e5378882bde
tarefa_id: T-192
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-23T19:02:28.546Z
hash_anterior: null
hash: 3db622893f5860b8bbbdd241c4968cca7b1625f03ee1ba0fb9d2f8e974c6379e
titulo: isentar eventos e .log.md da verificacao de wikilink em validar.js (OP-755)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se (1) com o conserto, node research/ferramentas/validar.js ainda acusar 'Wikilink nao resolvido' em research/tarefas/T-179/eventos/000004-tarefa-transicao.md, em OP-755...log.md, em Z-076...log.md ou em Z-077...log.md; (2) o teste novo em research/testes/nucleo.test.js, rodado no passo 0 contra validar.js SEM o conserto, nao falhar; ou, com o conserto, um wikilink quebrado em documento comum (.md que nao e .log.md nem evento) deixar de ser acusado, ou um wikilink quebrado dentro de evento ou .log.md continuar sendo acusado; (3) validar.js acusar erro que nao esta na base do passo 0; (4) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (5) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto de qualquer das duas linhas ancoradas de validar.js (o require de ./catraca-normativa e a chamada conferirCatraca(projectRoot, issues)); (6) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador (validar.js esta em ARQUIVOS_N3)
objetivo_sha256: 4b41bbb01f218597676577288c1c924ec5bcc21b8146bb56b100a28750ec0065
instrucoes_sha256: 2d71cb632d0d575fcee83e45534c616f487b32f61f29abcaf5bd3fd6c75f1ce7
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
