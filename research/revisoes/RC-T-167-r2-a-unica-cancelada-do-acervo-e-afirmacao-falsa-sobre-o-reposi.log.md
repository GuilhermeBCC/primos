---
id: research.historico.revisoes-rc-t-167-r2-a-unica-cancelada-do-acervo-e-afirmacao-falsa-sobre-o-reposi
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-167-r2-a-unica-cancelada-do-acervo-e-afirmacao-falsa-sobre-o-reposi.md
criado_em: 2026-09-07T13:33:47-03:00
atualizado_em: 2026-09-07T13:33:47-03:00
---

# Histórico — RC-T-167-r2-a-unica-cancelada-do-acervo-e-afirmacao-falsa-sobre-o-reposi.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T13:33:47-03:00 | revisor-critico | T-167 | criacao | parecer RC-T-167-r2 criado para T-167 por agente-1 | de057bddf92f |
| 2 | 2026-09-07 | revisor-critico | T-167 (parecer de merito por agente-1) | extensao | corpo do parecer redigido: contagem propria por reducao de eventos sobre 167 tarefas em 2026-09-07T16:30:56Z devolve 28 cancelada e 10 falhou, contra a frase da secao 7.1 que diz uma unica cancelada no acervo | 6f0eb9acea19 |
| 3 | 2026-09-07T14:19:40-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O conserto entrou exatamente como o menor conserto pedia, e eu o reconferi por comando proprio. A frase 'a unica cancelada do acervo, T-001' saiu: a secao 7.1 de outbox/resultado.md hoje diz 'T-001 e a unica cancelada entre as tarefas vinculadas as 29 oportunidades em_tarefa', declara que a rodada 1 afirmou sobre o acervo sem ter rodado o comando, e publica a contagem do acervo numa tabela de dois escopos. As contagens foram MEDIDAS por instrumento novo, outbox/codigo/medir-estados-acervo.js, e nao herdadas do meu parecer. Rodei-o eu mesmo em 2026-09-07T17:13:32Z, por reducao da cadeia de eventos das 167 tarefas: cancelada 28, falhou 10, concluida 78, terminais 116, soma conferida 167 - identico ao que a entrega publica em estados-acervo-R1.json (16:54:45Z) - com as 28 e as 10 listadas nome a nome (T-001 a T-007, T-016 a T-020, T-025 a T-031, T-038, T-040, T-058, T-098, T-099, T-110, T-111, T-126, T-130; e T-032, T-061, T-071, T-074, T-108, T-113, T-118, T-120, T-121, T-122), as mesmas listas do meu parecer. No escopo vinculado: cancelada 1 (T-001), falhou 1 (T-032). O mesmo arquivo publica a leitura pela projecao estado_operacional ao lado e devolve divergencias_projecao_x_eventos vazio, o que e um quarto caminho confirmando PROJECTION_MISMATCH 0. A secao 8.2 foi atualizada e agora diz que a aresta cancelada nao e um canto - 28 de 167 - e que o que e raro e o vinculo sobreviver ate la (1 das 28 alcancavel a partir de uma em_tarefa), com o buraco declarado em vez de estimado: as outras 27 ficam como 'nao ha instrumento', nao como 'nao ha vinculo'. As duas grandezas volateis da distribuicao publicada (em_conformidade 3, executando 1) ja nao batem com a minha rodada de 17:13:32Z (em_conformidade 2, devolvida 1, executando 1, resultado_entregue 1), e isso NAO e erro: o acervo se moveu entre 16:54:45Z e agora, a propria T-167 incluida, e as duas leituras somam 167. As celulas que sustentam a frase - 28, 10, 78, 116, 167 - nao se moveram. O achado 2 do parecer (nenhuma outra afirmacao de escopo trocado) era controle e continua valendo. | 566655ce80b0 |
