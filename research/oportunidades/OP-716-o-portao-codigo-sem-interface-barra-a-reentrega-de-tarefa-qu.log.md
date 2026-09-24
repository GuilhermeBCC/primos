---
id: research.historico.oportunidades-op-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Histórico — OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10 | sistema | T-092 | criacao | achado em T-092: o portao CODIGO_SEM_INTERFACE barra a reentrega de tarefa que voltou por bloqueio e nao por devolvida: a isencao de OP-571 so le a fotografia gravada em devolvida, e T-092 nao entrega sem reescrever fracao_por_escala.js e patch_divergencia_ap.js, cujos sha256 estao pinados em RES-T-092 secao 11 | 84989bff2a4c |
| 2 | 2026-09-10 | agente-cientifico | T-092 | extensao | o molde criado por oportunidades.js criar saiu com as cinco secoes em branco; preenchidas com a medicao de T-092 (as duas recusas CODIGO_SEM_INTERFACE, a leitura de tarefas.js:226/1179-1182/1308 que mostra que codigoAnterior so vem de devolvida), o menor conserto, o criterio de morte e a busca de duplicata contra OP-482/OP-571/OP-577 | 41341200ab31 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-194; defeito de portao que bloqueia T-092; conserto nomeado; quorum de nivel 3 declarado | 7683094a4164 |
| 4 | 2026-09-24 | agente-2 | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/tarefas.js (fotografiaDeReferencia, T-194) + research/tarefas/T-194/outbox/resultado.md — T-194 concluida: a isencao de CODIGO_SEM_INTERFACE passa a usar a fotografia outbox_codigo_sha256 do ultimo resultado_entregue, cobrindo volta por bloqueio; teste OP-716 em operacao.test.js falha antes e passa depois. O caso concreto T-092 (cadeia anterior ao conserto, sem fotografia) nao e alcancado e segue como residuo em OP-773. | eef3dcefc66e |
