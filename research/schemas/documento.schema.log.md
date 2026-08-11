---
id: research.historico.schemas-documento-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/documento.schema.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — documento.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 8bf924d1a0cb |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | extensao | campos de data e historico companheiro passaram a ser obrigatorios pelo schema de cabecalho | 8bf924d1a0cb |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 6a351f2c87d4 |
