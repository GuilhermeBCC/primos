---
id: research.historico.oportunidades-op-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-141 (PROP-T-141 n.4, confirmada por agente-3) | criacao | achado em T-141 (PROP-T-141 n.4, confirmada por agente-3): nenhum portao executa o codigo que a outbox publica como regeneravel: CODIGO_SEM_INTERFACE confere forma (module.exports e require.main) e nao que o programa roda, e T-141 atravessou em_revisao e em_conformidade com o comando publicado abortando em exit=1 | 53952d9c6f2b |
| 2 | 2026-09-03 | planejador | OP-577, triagem em 2026-09-03 | reclassificacao | reclassificada para aceita: achado real, mas o conserto exige decisao de sandbox/seguranca para executar codigo de agente dentro da transicao de estado -- decisao de arquitetura, nao ajuste local | 8820a8d985d9 |
| 3 | 2026-09-05 | sistema | OP-620 | correcao | evidencia nova (protocolo s7) vinda de OP-620, encerrada: instancias T-152 s2.5 e T-151 em que o numero esta na saida bruta e o erro e de valor/rotulo; presenca nao discrimina, reexecucao sim | c8ad5b6620f5 |
| 4 | 2026-09-05 | sistema | dono, sessao 2026-09-05 | correcao | decisao de sandbox do dono (delegada ao arquiteto): superficie regenerar.json, Node --permission com fs-read no repo e fs-write so em copia temporaria, sem rede e sem processo filho, teto 120 s, conferencia por sha256, so node em v1; papel_alvo de diretor para agente-cientifico para o planejador poder cortar a tarefa | 18b998909e2b |
| 5 | 2026-09-05 | sistema | revisao adversarial, sessao 2026-09-05 | correcao | correcoes da revisao adversarial da decisao de sandbox: --allow-fs-read da copia (sem isso T-141 aborta), campo stdout no regenerar.json (29 de 50 programas produzem por stdout), item fora_do_sandbox nao conta como gerador, reexecucao quando tabela ou regenerar.json mudam, roteamento sem a frase falsa sobre diretor, criterios 2-4 movidos para a secao Criterio de morte, norma contra raiz por __dirname | ec210ef5381f |
| 6 | 2026-09-05 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-001; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 727a7ef5ee70 |
| 7 | 2026-09-05 | dono | dono, sessao 2026-09-05 | correcao | tarefa T-120 cortada por ordem do dono (Guilherme, sessao 2026-09-05: 'vai de A, decide o sandbox por mim'), pelo mesmo caminho triar+criar do planejador, escolhendo esta OP em vez da ordem da fila (95a de 146) | 727a7ef5ee70 |
| 8 | 2026-09-05 | dono | dono, sessao 2026-09-05 | correcao | correcao: as entradas 6 e 7 registram uma criacao disparada com raiz errada (o script passou a raiz do projeto onde criar() espera research/tarefas), que gerou um T-001 orfao na raiz do repositorio, removido sem tocar em research/tarefas/T-001; estado volta a aceita e a marca 'Encaminhada para T-001' foi retirada; a tarefa sera cortada de novo pelo caminho certo | 5ee4b1163099 |
| 9 | 2026-09-05 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-158; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 0cb0c3d4efa8 |
| 10 | 2026-09-05 | dono | dono, sessao 2026-09-05 | correcao | tarefa T-158 cortada por ordem do dono (Guilherme, sessao 2026-09-05: 'vai de A, decide o sandbox por mim'), pelo mesmo caminho triar+criar do planejador, escolhendo esta OP em vez da ordem da fila (95a de 146); a decisao de sandbox e os criterios 2-4 estao no campo criterio_de_morte da tarefa | 0cb0c3d4efa8 |
| 11 | 2026-09-15 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-158 chegou a 'concluida' sem resolver OP-577: T-158 mediu viabilidade (teto/determinismo, reprovacao do caso T-141, nao-escrita na arvore git) e implementou um portao candidato (outbox/codigo/portao-regeneracao.js), mas nao integrou em research/ferramentas/tarefas.js/validateDeliveryReady - o executor recusou corretamente esse passo por estar fora do papel agente-cientifico. Hoje, em producao, nenhum portao ainda executa o codigo publicado pela outbox: o defeito que OP-577 descreve continua vivo ate uma tarefa de integracao aplicar o diff sugerido na secao 5 de outbox/resultado.md. | 1f2aa9e6cc88 |
