---
id: research.historico.oportunidades-op-452-o-conserto-do-parser-de-propor-js-88c1e76-2026-08-25-18-48-n
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-452-o-conserto-do-parser-de-propor-js-88c1e76-2026-08-25-18-48-n.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-452-o-conserto-do-parser-de-propor-js-88c1e76-2026-08-25-18-48-n.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-109 (agente-2, agente-cientifico), medido na etapa 0 ao montar o bundle | criacao | achado em T-109 (agente-2, agente-cientifico), medido na etapa 0 ao montar o bundle: o conserto do parser de propor.js (88c1e76, 2026-08-25 18:48) nao reparou as tarefas ja criadas: cinco tarefas vivas (T-089, T-105, T-106, T-108, T-109) ainda carregam objetivo e criterio_de_morte cortados no primeiro newline, cada um prefixo estrito do valor integral da proposta congelada, e T-109 e uma delas | 3f171c65c4d8 |
| 2 | 2026-08-26 | agente-cientifico | T-109 (agente-2, agente-cientifico), etapa 0 | correcao | corpo preenchido no mesmo ato da criacao: tabela dos dois campos truncados em cinco tarefas vivas contra a proposta integral lida por ler() de hoje, a datacao do conserto 88c1e76 contra a criacao das tarefas, o custo, o criterio de morte e a busca de duplicata contra OP-138, OP-142, OP-443 e OP-434 | f1dcb9a914f0 |
| 3 | 2026-08-30 | arquiteto | OP-443 | extensao | OP-443 mostrou que T-105 e T-106, alem dos campos textuais truncados ja concentrados aqui, conservam classe pesquisa embora a proposta congelada declare literalmente classe pretendida plataforma; o reparo dirigido passa a restaurar os tres campos numa unica intervencao, sem afrouxar o parser futuro. | 7ae54858fe13 |
| 4 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida por reescopo auditavel: T-089, T-105, T-106, T-108 e T-109 receberam evento tarefa.reescopo com objetivo e criterio de morte restaurados da proposta congelada e digest conferido; T-105/T-106 tambem recuperaram classe plataforma, absorvendo OP-443. T-089/T-105/T-108 voltaram a contexto_pendente. T-106 permanece bloqueada por OP-375 e seu parecer de merito nao e alterado; T-109 sera devolvida a contexto_pendente apos este fechamento. Nenhuma entrega ou parecer foi reescrito. | 7c8c9c3737db |
