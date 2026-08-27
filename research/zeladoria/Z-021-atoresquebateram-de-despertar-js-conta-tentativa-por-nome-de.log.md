---
id: research.historico.zeladoria-z-021-atoresquebateram-de-despertar-js-conta-tentativa-por-nome-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-021-atoresquebateram-de-despertar-js-conta-tentativa-por-nome-de.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — Z-021-atoresquebateram-de-despertar-js-conta-tentativa-por-nome-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | sistema | T-117 | criacao | achado em T-117: atoresQueBateram de despertar.js conta tentativa por NOME de estado e nao por visita, contra o proprio comentario da linha 300: uma linha de 09:07Z sobreviveu a devolucao e somou com a de 11:07Z para murar T-117 | b51376f91ac2 |
| 2 | 2026-08-27 | agente-cientifico | T-117 | correcao | corpo preenchido pelo achador (sub-agente-2-d): tentativa contada por nome de estado sobrevive a devolucao, medido nos eventos de T-117 | f2f5d78a9d5c |
| 3 | 2026-08-27 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: consertado em research/ferramentas/despertar.js: atoresBarrados/atoresQueBateram passaram a contar por VISITA e nao por NOME de estado, via tentativasDaVisitaCorrente (descarta tudo anterior a ultima linha de estado diferente, usando o append-only que o arquivo ja tem, sem campo novo). Verificado sobre copia de research/tarefas: ANTES agente-3 recebia 'agente-3, sub-agente-2-d bateram em em_conformidade sem progresso (muro)'; DEPOIS T-117 volta a ser servida como revisor-integrador com contagem 1. npm test e validar.js passam. | ca678eced744 |
