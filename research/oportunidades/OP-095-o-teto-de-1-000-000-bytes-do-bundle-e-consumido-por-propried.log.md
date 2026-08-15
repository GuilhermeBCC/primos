---
id: research.historico.oportunidades-op-095-o-teto-de-1-000-000-bytes-do-bundle-e-consumido-por-propried
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-095-o-teto-de-1-000-000-bytes-do-bundle-e-consumido-por-propried.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-095-o-teto-de-1-000-000-bytes-do-bundle-e-consumido-por-propried.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-041 (agente-2, revisor-critico), RC-T-041 secao Oportunidades | criacao | achado em T-041 (agente-2, revisor-critico), RC-T-041 secao Oportunidades: o teto de 1.000.000 bytes do bundle e consumido por propriedade.md, arquivo vivo e append-only alheio ao lote: T-041 registrou 936.164 B na montagem e a mesma conta hoje da 960.407 B, folga de 39.593 B | e3613e5da6a7 |
| 2 | 2026-08-15 | revisor-critico | RC-T-041 | correcao | corpo preenchido por agente-2 (revisor-critico): oportunidade, por que vale, custo, criterio de morte e busca de duplicata | e15ac84233ea |
| 3 | 2026-08-15 | arquiteto | drenagem da fila | reclassificacao | mountContext deixou de somar ownershipSource.bytes (propriedade.md inteiro) ao teto de contexto: o conteudo nunca e entregue no bundle, so o sha256 e usado como hash-pin; medido antes/depois (491826 -> 309891 B numa tarefa minima) e travado por teste de invariancia ao crescimento do arquivo | 3739d24f5e54 |
