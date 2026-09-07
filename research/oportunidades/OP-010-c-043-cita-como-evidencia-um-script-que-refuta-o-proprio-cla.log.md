---
id: research.historico.oportunidades-op-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | arquiteto | revisao adversarial do lote 3, 11/ago | criacao | script citado como evidencia conclui textualmente que o numero do claim tem erro de sinal; achado por leitura de codigo na revisao adversarial | 9eae6d0cf0be |
| 2 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado; encaminhamento para tarefa ou encerramento por conserto estrutural | 768b431aeacd |
| 3 | 2026-09-07 | revisor-integrador | oportunidades.js encerrar | reclassificacao | T-008 reproduziu os dois ajustes fora do C++ e propos a reescrita, mas declarou nao alterar o legado; quem resolveu foi a rodada de 2026-08-21 do arquiteto por ordem do dono, que enactou o achado 1 de RC-C-043 (hoje resolvida). Isso resolve o enunciado porque a evidencia citada deixou de contradizer o numero do claim: o numero saiu. Conferido em 2026-09-07, fontes-legadas/brain/REGISTRY.md linha 166 nao afirma mais R_crivo = -0.034 e sim o sinal negativo em todo x medido em [10^9, 10^18] mais a extrapolacao condicionada a exclusao declarada de x=10^9, com rigor R2 na propria celula, e research/evidencias/brain/C-043/evidencia.md linha 40 carrega o mesmo texto. Continua de pe, e nao e desta OP: o achado 3 de RC-C-043, que a exclusao de x=10^9 decide o sinal e nao foi declarada como criterio previo, e separar convergencia de crescimento lento exige medicao nova em x maior ou igual a 10^19. | de75459515d9 |
