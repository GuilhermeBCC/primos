---
id: research.historico.oportunidades-op-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | sistema | retrospectiva:bloqueios-abertos (2026-08-12) | criacao | limiar 'bloqueios-abertos' cruzado na retrospectiva de 2026-08-12: o achado precisava virar fila, e projecao nao e fila | 07c2907a3933 |
| 2 | 2026-08-12 | arquiteto | alinhamento triagem/criacao | extensao | faltava criterio de morte, que a triagem so exigia de tipo pesquisa e a criacao exige de todos: a candidata passava na triagem e era recusada na criacao, e nunca virava tarefa | 3e3c538dad49 |
| 3 | 2026-08-12 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-032; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 3fd286884a8b |
| 4 | undefined | arquiteto | reparo do defeito de marcarEmTarefa | correcao | a entrada anterior foi gravada com tipo_mudanca invalido ('undefined') por marcarEmTarefa nao passar o tipo; o campo foi reparado para 'reclassificacao' e a ferramenta corrigida — o ato registrado na entrada anterior continua valendo | 3fd286884a8b |
| 5 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: tres pareceres bloqueantes abertos: o registro cientifico esta fino, e isso nao e defeito do sistema de fluxo | 4961f4e5bc19 |
| 6 | 2026-09-07 | revisor-integrador | oportunidades.js encerrar | reclassificacao | T-032 falhou pelo criterio de morte proprio, medindo que C-020, C-043 e C-097 nao tinham artefato regeneravel, e portanto NAO resolveu esta OP; quem resolveu foi a rodada de 2026-08-21 do arquiteto por ordem do dono, que enactou o menor conserto de cada um dos tres pareceres, cada um na superficie que ele nomeia. Isso resolve o enunciado porque ele conta pareceres bloqueantes ABERTOS, e os tres estao estado resolvida desde 2026-08-21 (research/revisoes/RC-C-020-..., RC-C-043-... e RC-C-097-...), medido por leitura do front matter em 2026-09-07, sem nenhum outro parecer bloqueante aberto contra as tres entidades. Uso encerrar e nao sem-desfecho de proposito: a tarefa esta falhou, faixa que DEC-006 secao 6b deixou em aberto e que o comando recusa com razao, e o rotulo que cabe e o que aponta artefato resolvedor. Continua de pe, e nenhum e bloqueante nem desta OP: o achado 3 de RC-C-020 (o verbo governa afirma causalidade), o achado 2 dele (C-020 hoje tem dossie e o validador acusa hipotese confirmada exige R3 ou R4, ver OP-007 e OP-627), o achado 3 de RC-C-043 e o passo 3 de RC-C-097. | 4c122b2e4327 |
| 7 | 2026-09-07 | zelador | zelador, revisao adversarial da migracao do passivo de DEC-006 7.3 (achado 1); nenhum ato revertido | extensao | ANOTACAO, NAO REVERSAO: o encerramento de 2026-09-07 continua valendo e nao esta sendo contestado — ele fecha o enunciado que conta pareceres bloqueantes ABERTOS, e os tres (RC-C-020, RC-C-043, RC-C-097) estao resolvida. O que esta entrada registra e que o CRITERIO DE MORTE PROPRIO desta OP nao foi remedido: ele mandava, se o artefato regeneravel exigido pela condicao 1 da barra nao pudesse ser produzido a partir do que existe hoje no repositorio, registrar a entidade como sustentada por evidencia inexistente. Medido por mim as 21:00:23 e 21:00:32 de 2026-09-07: find . -name *auditoria_r_crivo* -not -path ./.git/* -not -path ./.claude/* devolve saida vazia, e fontes-legadas/brain/REGISTRY.md linha 166 mantem C-043 com status sustentado nomeando esse mesmo arquivo como evidencia, declarando ali que compilar e executar e o comando. O mesmo sumico foi medido nesta rodada no motivo de encerramento de OP-015 e nao foi levado a esta OP. O residuo — claim vivo apoiado em artefato que nao existe — ficou sem dono e foi registrado em OP-669, papel_alvo diretor. Esta entrada nao altera o documento: o digest e igual ao da entrada anterior de proposito. | 4c122b2e4327 |
