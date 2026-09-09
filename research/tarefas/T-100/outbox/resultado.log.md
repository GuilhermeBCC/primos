---
id: research.historico.tarefas-t-100-outbox-resultado
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/tarefas/T-100/outbox/resultado.md
criado_em: 2026-09-01
atualizado_em: 2026-09-09
---

# Histórico — resultado.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | executor | OP-444, conserto real em 2026-09-01 | criacao | OP-444: acrescenta correcao datada nas secoes 6.2 e 10 revertendo a causa e a direcao de f, per RC-T-100 achados 1-2 bloqueantes; o 1,61x mede disponibilidade de nucleo (2,11 de 12), teto de Amdahl da realizacao e 7,49x, e f cai com N em vez de crescer, recalculado dos CSV ja entregues sem experimento novo | 3684aca30ecf |
| 2 | 2026-09-08 | executor | OP-623, conserto real em 2026-09-08 | correcao | OP-623 reverificou em 2026-09-05 que os achados 3 a 6 de RC-T-100, todos nao-bloqueantes, seguiam verbatim: o conserto de 2026-09-01 fechou so os dois bloqueantes e o parecer foi resolvido pela causa maior, deixando os quatro menores sem rota. Foram consertados rotulo e alcance de frase — a contradicao "forma mais forte" contra a secao 9, a citacao de REGISTRY.md que o bundle nao sustenta, o cabecalho "3 repeticoes por ponto" sobre linhas ipc com n=1, e o rotulo "serial (s)" sobre um redundante W=1 —, sem tocar numero, tabela, portao nem veredito. Entrada gravada com atraso em 2026-09-09; ver entrada 3 | 991302d5d1c6 |
| 3 | 2026-09-09 | executor | evento 000024 (devolucao por defeito formal), OP-683 | correcao | a entrada 2 acima nao existia: o alvo mudou em 2026-09-08 e o log parou no digest de 2026-09-01, entao quem reconstruisse a versao corrente pelo historico recebia a pre-conserto, que e exatamente o texto que RC-T-100 achados 3 a 6 condenaram (protocolo historico-de-arquivo, secao 5). Junto, a l.10 do alvo declarava atualizado_em 2026-08-26 enquanto a l.237 do mesmo arquivo abre uma correcao datada de 2026-09-08: o cabecalho contradizia o corpo sobre a data da propria versao entregue. Esta entrada registra a unica mudanca de bytes de hoje, que e a l.10 passando a atualizado_em 2026-09-09 | a7bfc709f854 |
