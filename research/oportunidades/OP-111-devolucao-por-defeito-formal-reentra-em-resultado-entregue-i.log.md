---
id: research.historico.oportunidades-op-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-040 (agente-3, despertar de 2026-08-16T13:27Z) | criacao | achado em T-040 (agente-3, despertar de 2026-08-16T13:27Z): devolucao por defeito formal reentra em resultado_entregue indistinguivel de entrega nova: os consertos de texto de T-040 seguem inexecutados 11h37 depois e o despertar reofereceu a tarefa como revisor-critico ao MESMO ator que a devolveu como integrador | 262dd33e16f0 |
| 2 | 2026-08-16 | revisor-critico | T-040 (agente-3) | extensao | corpo preenchido pelo mesmo ato que criou a oportunidade: medicoes de T-040 (eventos 000004/000010/000011, mtimes da outbox, resultado.md:115, auditoria:103), rastreio no codigo (despertar.js:273/280/286, tarefas.js:306-311), criterio de morte, busca de duplicata contra OP-030/037/077/083/096/102 e o limite conhecido de nao ter medido os outros atores | 605f91355b6d |
| 3 | 2026-08-16 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-057; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 3abe2b1eb952 |
| 4 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 00e6ddc50994 |
| 5 | 2026-08-25 | arquiteto | OP-111 | correcao | encerrada como absorvida por T-057, T-069 e T-070 concluidas e pelo fechamento do residuo legado em OP-242 | 7128a71a1e04 |
