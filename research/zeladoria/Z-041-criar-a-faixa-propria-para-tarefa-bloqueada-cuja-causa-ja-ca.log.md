---
id: research.historico.zeladoria-z-041-criar-a-faixa-propria-para-tarefa-bloqueada-cuja-causa-ja-ca
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-041-criar-a-faixa-propria-para-tarefa-bloqueada-cuja-causa-ja-ca.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — Z-041-criar-a-faixa-propria-para-tarefa-bloqueada-cuja-causa-ja-ca.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | manual | criacao | achado em manual: criar a faixa propria para tarefa bloqueada cuja causa ja caiu, acima do estoque de montagem, por ordem do dono em 2026-09-01 | 401bab560969 |
| 2 | 2026-09-02 | auditoria-externa | ordem direta do dono, 2026-09-01 | extensao | corpo preenchido no mesmo turno da criacao: a medicao que sustenta a faixa (21 tarefas nos degraus 1-10, 16 bloqueadas com mediana 141h, 66 de 75 saidas fora da escada), a posicao escolhida com o motivo de nao ser acima nem abaixo, o precedente da faixa de zeladoria, e a verificacao | 8a26cc46d6f5 |
| 3 | 2026-09-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Faixa criada na posicao 7, por ordem do dono. despertar.js: a selecao das bloqueadas virou bloqueadasElegiveis + servirBloqueada, chamadas em duas posicoes — as de causa caida antes de contexto_pronto, as de causa viva no degrau agora 13; os dois filtros (ator do bloqueio, OP-378) ficam num lugar so, e a selecao passou a usar o inventario ja filtrado por excluirTarefas e --tarefa em vez de um listTasks novo, o que tambem fecha a brecha de um subator vinculado receber outra bloqueada. FLUXO.md: tabela renumerada 7-16 para 8-17, linha 7 nova, linha 13 restrita a causa viva, secao explicando a posicao, e a nota do array PRIORIDADE corrigida. DESPERTAR.md secao 4: os campos da ordem e os dois atos distintos. Historico registrado nos dois. Teste Z-041 em operacao.test.js: com estoque de montagem presente, a bloqueada de causa caida e servida primeiro; quem bloqueou e barrado e recebe a montagem; causa viva nao ganha a faixa. Provado que discrimina: contra o despertar.js anterior o teste FALHA (serve T-971 em vez de T-972). OP-564, Z-035, Z-036, OP-378 x3, OP-112 e OP-475 seguem passando. npm test 273/273 (275 testes, 2 pulados, 0 falhas), validar.js PASSOU (4781 documentos, 0 avisos). | 37acd11b46f3 |
