---
id: research.historico.oportunidades-op-004-detector-de-tautologia-nao-avalia-p-nao-primo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-004-detector-de-tautologia-nao-avalia-p-nao-primo.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — OP-004-detector-de-tautologia-nao-avalia-p-nao-primo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | inventario de migracao, 05/ago | criacao | a ferramenta que carrega o nome do gate implementa o proxy e nao o teste direto | e097d2d2d47e |
| 2 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 0ae33bc1ccf7 |
| 3 | 2026-08-11 | arquiteto | decisao das oportunidades abertas, por delegacao do dono | correcao | decisao registrada e estado atualizado para em_tarefa; encaminhada para T-013 pela saida minima honesta | dfdc92a454c2 |
| 4 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: o detector de tautologia nao avalia p nao primo: o que a ferramenta faz diverge do que o criterio dela declara | 551ec5b4adfa |
| 5 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 7ff1077705ad |
