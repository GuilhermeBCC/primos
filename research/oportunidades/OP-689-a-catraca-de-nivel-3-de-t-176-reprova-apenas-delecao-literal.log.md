---
id: research.historico.oportunidades-op-689-a-catraca-de-nivel-3-de-t-176-reprova-apenas-delecao-literal
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-689-a-catraca-de-nivel-3-de-t-176-reprova-apenas-delecao-literal.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — OP-689-a-catraca-de-nivel-3-de-t-176-reprova-apenas-delecao-literal.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | T-176 | criacao | achado em T-176: a catraca de nivel 3 de T-176 reprova apenas delecao literal de ancora: tres afrouxamentos aditivos medidos passam, inclusive um que desliga a propria catraca mantendo o texto da ancora, e a conclusao de que o laco de DEC-010 secao 5 esta fechado nao se sustenta | 4760fc20130a |
| 2 | 2026-09-09T10:20:00-03:00 | revisor-critico | T-176 | extensao | corpo preenchido por agente-3 (revisor-critico) a partir do achado 1 bloqueante de RC-T-176 | b221f7778c6c |
| 3 | 2026-09-09 | planejador | agente-3 (planejador), replicando marcarEmTarefa de planejar.js | reclassificacao | triada por agente-3; aceita pelo planejador e encaminhada para T-177 (volta 2 do guardiao da barra, com a catraca ligada); sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 7623cbc6cd6d |
| 4 | 2026-09-09 | sub-auditoria-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/catraca-normativa.js — T-177 concluida em 2026-09-10T00:08:00Z fecha o que OP-689 mediu. OP-689 afirmava que a catraca reprovava apenas delecao literal e que tres afrouxamentos aditivos medidos passavam (excecao ao lado da clausula, clausula rebaixada a apendice revogado, chamada envolvida em condicao em validar.js). Na minha corrida propria do gerador research/tarefas/T-177/outbox/codigo/contornos.js (2026-09-09T23:55:21Z-23:57:09Z, UTC) os NOVE contornos, esses tres inclusive, sao reprovados: contornos que ainda PASSAM: nenhum -- de 9; a tabela ANTES da entrega (19:08:33Z) tinha 1,2,3,4,5,6,7,8,9 -- de 9. O artefato que resolveu e research/ferramentas/catraca-normativa.js (janela de secao, marcadores de anulacao com tabela de excecoes nomeadas, normalizacao que ignora comentario HTML, noEscopo por copia-do-repositorio), com research/ferramentas/tarefas.js passando a cobrar o quorum de nivel 3 na transicao -- exercido de fato por esta tarefa: exigirQuorumNivel3 devolveu cobrado=true com tocados=[catraca-normativa.test.js, catraca-normativa.js, tarefas.js] e linhagens=[agente-2, agente-3, auditoria]. Limites residuais NAO viajam com o encerramento e ficam com RC-T-177 (maior, aberta) e RC-T-177-r2 (maior, aberta): ancora sobre texto literal nao distingue endurecer de afrouxar, e o contador de quorum ignora resultado_entregue, que nao carrega papel. | c483db8370d3 |
