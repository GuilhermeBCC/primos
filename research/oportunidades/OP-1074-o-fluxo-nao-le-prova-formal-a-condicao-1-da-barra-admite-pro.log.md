---
id: research.historico.oportunidades-op-1074-o-fluxo-nao-le-prova-formal-a-condicao-1-da-barra-admite-pro
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1074-o-fluxo-nao-le-prova-formal-a-condicao-1-da-barra-admite-pro.md
criado_em: 2026-12-08
atualizado_em: 2026-12-08
---

# Histórico — OP-1074-o-fluxo-nao-le-prova-formal-a-condicao-1-da-barra-admite-pro.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-08 | sistema | pedido do dono em chat, 2026-12-08 (preparar o repositorio para validar claims com Lean); lean/README.md secao 6 | criacao | achado em pedido do dono em chat, 2026-12-08 (preparar o repositorio para validar claims com Lean); lean/README.md secao 6: O fluxo nao le prova formal: a condicao 1 da barra admite prova formal completa, mas o dossie nao aponta o .lean e o validador nao confere que o teorema registrado em lean/registro.json ainda compila | dc0d394f1e5a |
| 2 | 2026-12-08 | arquiteto | pedido do dono em chat, 2026-12-08 | extensao | corpo preenchido: o projeto lean/ foi preparado e a condicao 1 da barra admite prova formal, mas dossie e validador nao leem lean/registro.json nem lean/verificacao.json; menor conserto, criterio de morte e busca de duplicata (OP-691, OP-696, OP-697, OP-969 nao sao duplicatas) | c1ab16e07beb |
| 3 | 2026-12-08 | planejador | oportunidades.js aceitar | reclassificacao | Sete perguntas (planejador, 2026-12-08, ator sub-arq-p). (1) criterios vivos: git grep -n -E 'verificacao_formal\|lean/registro\|lean/verificacao' -- research/ferramentas research/schemas devolve 0 linhas (conferencia inexistente, a morte e possivel) e grep -n -E 'sha256\|digest' lean/verificacao.json lean/registro.json devolve 0 linhas, entao a morte (2) hoje e indecidivel: a tarefa tem de fazer lean.js verificar gravar digesto do .lean. (2) criterio de morte existe, tres bracos mediveis por fixture. (3) artefato existe: lean/verificacao.json ok:true com 3 teoremas e npm run lean:controle como fixture negativa. (4) nao e duplicata: git grep -n -E 'OP-1074\|verificacao_formal\|lean/registro.json\|lean/verificacao.json' -- research/tarefas research/oportunidades so acha a propria OP e RESERVAS.jsonl; nenhuma tarefa viva trata do tema. (5) menor conserto nomeado (campo opcional no dossie + conferencia em validar.js que le JSON, sem rodar lake). (6) cabe num ciclo se fatiada: campo e conferencia e digesto e teste; o custo e o quorum de nivel 3, nao o tamanho. (7) nao se aplica: tipo defeito. Prioridade 2 (defeito de rastreabilidade); DEC-012 expirou em 2026-10-21. | 96177469be56 |
| 4 | 2026-12-08 | planejador | tarefas.js create | reclassificacao | triada por sub-arq-p; aceita pelo planejador e encaminhada para T-326; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 35bdbd088146 |
| 5 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-326/outbox/resultado.md — sub-arq-i (integrador) reconferiu o criterio da OP (falsifica-se se a conferencia ja existir): git grep -c -E 'lean/verificacao\.json' -- research/ferramentas/validar.js research/schemas/evidencia.schema.md devolve linhas em validar.js e no schema (git 2.47.1, GNU -E), e node --test research/testes/verificacao-formal.test.js da 27 pass 0 fail; npm run research:preflight PASSOU. T-326 concluida por sub-arq-i; artefato produzido por sub-arq-e (executor), parecer RC-T-326 de sub-arq-c; encerrador distinto do produtor. | 83279c2a20df |
