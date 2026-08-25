---
id: research.historico.oportunidades-op-363-raizlegada-cai-em-raizes-0-quando-nenhuma-raiz-existe-e-a-as
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-363-raizlegada-cai-em-raizes-0-quando-nenhuma-raiz-existe-e-a-as.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — OP-363-raizlegada-cai-em-raizes-0-quando-nenhuma-raiz-existe-e-a-as.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | sistema | T-071 | criacao | achado em T-071: raizLegada cai em RAIZES[0] quando nenhuma raiz existe, e a asercao do teste 1 passaria num mundo sem raiz legada | 047a3961f68b |
| 2 | 2026-08-24 | revisor-critico | T-071 | correcao | corpo preenchido por agente-2 na contra-auditoria do conserto 2b5b4c8 durante o parecer RC-T-071 | 24df81c94e67 |
| 3 | 2026-08-25 | arquiteto | OP-363 | correcao | A regressao passou a afirmar a existencia da raiz antes de usar o fallback textual, preservando o comportamento util de lib/legado.js. | 354cf719e25e |
