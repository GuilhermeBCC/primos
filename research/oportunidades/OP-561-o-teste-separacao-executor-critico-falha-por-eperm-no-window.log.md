---
id: research.historico.oportunidades-op-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | revisao da varredura de triagem, 2026-09-01 | criacao | achado em revisao da varredura de triagem, 2026-09-01: o teste separacao executor critico falha por EPERM no Windows: renewLease renomeia por cima do arquivo que acabou de ler, e portao instavel vira portao ignorado | 55dd1710876d |
| 2 | 2026-09-01 | auditoria-externa | revisao da varredura de triagem | extensao | corpo preenchido e medido_em gravado no mesmo turno: diagnostico do EPERM em renewLease (le o destino em lease.js:160, renomeia por cima em :164) e as cinco outras ocorrencias do padrao, nao medidas | 232cb4e0b302 |
