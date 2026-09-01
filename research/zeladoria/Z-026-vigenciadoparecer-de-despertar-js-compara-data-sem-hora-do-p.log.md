---
id: research.historico.zeladoria-z-026-vigenciadoparecer-de-despertar-js-compara-data-sem-hora-do-p
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-026-vigenciadoparecer-de-despertar-js-compara-data-sem-hora-do-p.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — Z-026-vigenciadoparecer-de-despertar-js-compara-data-sem-hora-do-p.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | T-120 | criacao | achado em T-120: vigenciaDoParecer de despertar.js compara data SEM hora do parecer (parseia como meia-noite UTC) contra o instante completo de resultado_entregue: 123 de 123 pareceres tem data sem hora, 146 de 146 entradas ocorrem apos 00:00Z, e 90 de 96 pareceres viram falsamente ANTERIORES | ba7eedc0f825 |
| 2 | 2026-08-31 | revisor-critico | T-120 | extensao | a ferramenta cria o item so com o esqueleto; o corpo (o que esta errado com arquivo e linha, a medicao de 123/123, 146/146 e 90/96, o efeito medido nesta rodada e o menor conserto com o patch) foi preenchido no mesmo ato | 0035cabad09d |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-1: vigenciaDoParecer em despertar.js:843 passou a tratar data de parecer SEM componente de hora como o fim do dia (data + 24h - 1ms) em vez do inicio, de modo que um parecer so e ANTERIOR quando o dia inteiro dele precede a entrega. Medido no acervo antes do conserto: 73 de 76 pareceres abertos com evento de resultado_entregue eram classificados ANTERIOR porque meia-noite UTC antecede qualquer instante do dia; depois do conserto restam 14, que sao os pareceres cujo dia realmente precede a entrega. npm test 246/246 e research:preflight PASSOU 4681 documentos. | 3a41d08ac919 |
