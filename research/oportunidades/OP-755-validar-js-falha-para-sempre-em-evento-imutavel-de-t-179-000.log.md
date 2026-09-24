---
id: research.historico.oportunidades-op-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.md
criado_em: 2026-09-17
atualizado_em: 2026-09-17
---

# Histórico — OP-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-17 | sistema | Z-076 | criacao | achado em Z-076: validar.js falha para sempre em evento imutavel de T-179 (000004) por conter o texto literal [[wikilink]] em prosa, sem excecao de escopo para eventos historicos | c03e931e827e |
| 2 | 2026-09-17 | agente-3 | manual | correcao | preencher o corpo (oportunidade, por que vale, custo, criterio de morte, busca de duplicata) recem criado com --forcar-op, exigido antes da fila ser triada | dc657b507bd4 |
| 3 | 2026-09-17 | agente-3 | manual | correcao | escapar [[wikilink]] com crase no titulo (H1), e ampliar o escopo do achado: o mesmo efeito de cauda ja se replicou nas entradas append-only de Z-076.log.md e deste proprio OP-755.log.md, entao o conserto tem de isentar tambem **/*.log.md, nao so eventos | fb07d5644068 |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-192; seis respostas positivas com comando; defeito que bloqueia o preflight (5 erros medidos); criterio de morte reescrito no escopo do conserto; quorum de nivel 3 declarado porque validar.js esta em ARQUIVOS_N3 | fecd45741c7d |
| 5 | 2026-09-23 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/validar.js (validateLinksAndBlocks, commit 918bade1) + research/testes/nucleo.test.js test OP-755 — T-192 concluida por agente-3: validar.js deixa de resolver wikilink em .log.md e research/tarefas/*/eventos/; os 5 falso-positivos saem (validar.js PASSOU 6391 documentos); teste falha em 5bae0982 e passa em 918bade1 (RC-T-192). Causa a montante (titulo verbatim no historico por oportunidades.js/zeladoria.js) fica fora, declarada na entrega | e2657c926c8c |
