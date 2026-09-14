---
id: research.historico.oportunidades-op-583-parecer-ausente-conta-pareceres-em-qualquer-estado-tarefa-re
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-583-parecer-ausente-conta-pareceres-em-qualquer-estado-tarefa-re.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-583-parecer-ausente-conta-pareceres-em-qualquer-estado-tarefa-re.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-134, ao fechar RC-T-134 | criacao | achado em T-134, ao fechar RC-T-134: PARECER_AUSENTE conta pareceres em qualquer estado: tarefa reescopada e reexecutada satisfaz o portao com um parecer antigo ja resolvido, sem novo julgamento de merito | 154fdfe51da5 |
| 2 | 2026-09-03 | revisor-critico | T-134, ao fechar RC-T-134 | correcao | corpo preenchido pelo revisor-critico (agente-1) na rodada que fechou RC-T-134: medicao por leitura de codigo (tarefas.js:1237 e revisao-critica.js:93-97 contam parecer em qualquer estado; a checagem de vigencia de OP-244 vive so em despertar.js:1152), custo, criterio de morte e busca de duplicata contra OP-244, OP-035, OP-100 e OP-245 | b4f9c4a097b3 |
| 3 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/revisao-critica.js; research/ferramentas/tarefas.js; research/ferramentas/despertar.js; research/testes/operacao.test.js — Transicao em_conformidade exige parecer vigente em relacao ao ultimo evento resultado_entregue, pela funcao compartilhada parecerVigente tambem usada no despertar. Parecer anterior aberto ou resolvido e parecer retirado nao satisfazem a porta; datas completas comparam instantes, legado sem hora conserva a consulta git e fallback documentado. Regressao portas 4 e 5 recusa inclusive dry-run e aceita resolvido posterior; tres fixtures de reentrega agora emitem parecer novo. node --test research/testes/operacao.test.js: 190/190 passaram. Nenhuma tarefa historica foi reescrita. | b182d810e103 |
