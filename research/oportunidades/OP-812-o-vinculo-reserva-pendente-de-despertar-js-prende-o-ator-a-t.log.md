---
id: research.historico.oportunidades-op-812-o-vinculo-reserva-pendente-de-despertar-js-prende-o-ator-a-t
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-812-o-vinculo-reserva-pendente-de-despertar-js-prende-o-ator-a-t.md
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Histórico — OP-812-o-vinculo-reserva-pendente-de-despertar-js-prende-o-ator-a-t.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-02 | sistema | despertar agente-4 2026-10-02, T-072 (porta PROPOSTAS_PENDENTES) | criacao | achado em despertar agente-4 2026-10-02, T-072 (porta PROPOSTAS_PENDENTES): o vinculo reserva_pendente de despertar.js prende o ator a tarefa barrada por PROPOSTAS_PENDENTES mas nao marca a tarefa para os outros: em T-072 agente-4 recebeu a ordem de revisor-critico as 17:36:23Z (rodadas/agente-4/ordem.json, servida_em) e agente-2 abriu em_revisao as 17:40:13Z e fechou as 17:46:14Z (grep ocorrido_em nos eventos 000021 e 000022), com os dois medindo o merito em paralelo | ce1b83ae3b93 |
| 2 | 2026-10-02 | revisor-integrador | T-072, despertar agente-4 2026-10-02 | extensao | corpo preenchido por agente-4 no ato do registro: a OP nasceu com as secoes em modelo; entram os instantes medidos (ordem.json e eventos 000021/000022 de T-072), a leitura das linhas de despertar.js marcada como leitura, o criterio de morte em fixture de dois atores e a busca de duplicata com o que nao foi lido | de91eab115f4 |
| 3 | 2026-10-02 | revisor-integrador | T-072, despertar agente-4 2026-10-02 | correcao | as linhas de despertar.js citadas no corpo vinham de sed sem numeracao e duas estavam erradas; trocadas pelas que grep -n devolve (1685, 1689, 1855, 1862) e o comando passou a ser nomeado | fcc5fe1301db |
| 4 | 2026-10-02 | revisor-integrador | T-072, despertar agente-4 2026-10-02 | correcao | a contagem da busca de duplicata vinha de uma listagem cortada por tail; grep -il com grep -vc devolve 18 outros arquivos, e o texto passa a dizer que so 13 titulos foram vistos | 66f0019eb6f9 |
| 5 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; aceita sem tarefa: colisao medida por carimbo de tempo em T-072, causa por leitura; primeira fatia nomeada (fixture de dois atores); fora do limite de tres tarefas desta rodada | da7e791d9476 |
