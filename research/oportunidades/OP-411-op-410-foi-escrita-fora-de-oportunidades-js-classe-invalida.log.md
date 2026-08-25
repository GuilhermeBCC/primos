---
id: research.historico.oportunidades-op-411-op-410-foi-escrita-fora-de-oportunidades-js-classe-invalida
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-411-op-410-foi-escrita-fora-de-oportunidades-js-classe-invalida.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-411-op-410-foi-escrita-fora-de-oportunidades-js-classe-invalida.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-048, preflight de encerramento do revisor-integrador em 2026-08-25T18:52Z | criacao | achado em T-048, preflight de encerramento do revisor-integrador em 2026-08-25T18:52Z: preflight ficou vermelho por OP-410 escrita fora de oportunidades.js com classe_defeito caminho-nao-medido, que o proprio CLASSES_DEFEITO recusaria na criacao | 43a0981b9750 |
| 2 | 2026-08-25 | revisor-integrador | T-048, agente-3 | correcao | renumerado de OP-410 para OP-411 e corpo preenchido no mesmo ato. reserveId devolveu 410 porque o OP-410 escrito a mao nunca entrou em RESERVAS.jsonl (ledger terminava em 409), e dois documentos passaram a declarar id: OP-410. Renomeei o meu, nao toquei no alheio, acrescentei a entrada 411 ao ledger, e a colisao virou a medicao 2 do proprio achado | 6320529c4c9a |
| 3 | 2026-08-25 | revisor-integrador | T-048, agente-3 | extensao | o autor do OP-410 trocou caminho-nao-medido por residuo-de-conserto as 15:51 local, entre a minha medicao do vermelho e o fim desta escrita, e o preflight voltou a PASSOU 3834/3834. Declarado no corpo: a medicao 1 vira historica, a lacuna que ela expoe e a medicao 2 seguem vivas. Nao silenciei o vermelho nem reivindico o conserto | f57f7d71e7c2 |
| 4 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 67a8f8c89291 |
| 5 | 2026-08-25 | arquiteto | OP-411 | correcao | O preflight passou a cruzar cada oportunidade canonica com RESERVAS.jsonl e a recusar documento manual sem reserva ou linha JSON invalida. | 58b506d58fe8 |
