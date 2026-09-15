---
id: research.historico.oportunidades-op-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-612-lista-de-arquivos-em-spawnsync-estoura-o-limite-de-32767-car.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura) | criacao | achado em T-152 (proposta 4 do executor, confirmada por agente-3; corte reproduzido por busca binaria propria em 341 cabe / 342 estoura): lista de arquivos em spawnSync estoura o limite de 32767 caracteres do Windows e vira erro que um chamador descuidado le como zero: corte medido em 342 arquivos | be91fcc042a1 |
| 2 | 2026-09-05 | revisor-critico | T-152 (degrau de merito, RC-T-152, agente-3) | extensao | corpo preenchido pelo revisor-critico que confirmou a proposta 4 do executor: o corte de argv foi refeito por busca binaria propria (341 cabe / 342 estoura) e a varredura de research/ inteiro foi instrumentada para conferir que nenhum lote parte argumento | ed875c3adaea |
| 3 | 2026-09-14 | arquiteto | OP-612 | extensao | Auditoria identifica dois benchmarks que ainda passam corpus inteiro ao rg, impedindo baixa indevida por absorcao no conserto local de busca-literal; registra comandos, limites da leitura e verificacoes que faltam. | 7bf5260a997b |
| 4 | 2026-09-14 | arquiteto | OP-612 | correcao | Registra loteamento nos dois benchmarks e na rota hibrida, preservando ordem e resultados; regressao real detectou e impediu reordenacao, e cobre corpus acima do teto, vazio e falha parcial. | c6c46d0946af |
| 5 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/rg-em-lotes.js — Auditoria dos processos em research/ferramentas localizou e corrigiu os dois benchmarks, incluindo rota hibrida; busca-literal ja loteava. Helper preserva ordem e limita argv por custo conservador; publica lotes, nao executa corpus vazio e falha alto em erro parcial. Duas regressões OP-612 passaram com rg real, paridade byte a byte e 320 arquivos acima do teto. npm test: 341 testes, 336 pass, 5 skips, 0 fail; preflight passou com 3 avisos preexistentes. Placares historicos de Ollama nao foram reemitidos. | ee51a2fb26dd |
