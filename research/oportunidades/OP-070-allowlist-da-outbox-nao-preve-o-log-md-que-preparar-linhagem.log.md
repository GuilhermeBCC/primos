---
id: research.historico.oportunidades-op-070-allowlist-da-outbox-nao-preve-o-log-md-que-preparar-linhagem
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-070-allowlist-da-outbox-nao-preve-o-log-md-que-preparar-linhagem.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-070-allowlist-da-outbox-nao-preve-o-log-md-que-preparar-linhagem.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-035 | criacao | achado em T-035: allowlist da outbox nao preve o .log.md que preparar-linhagem.js emite: 5 caminhos previstos, 6 arquivos escritos | 6b31a1bd0d4d |
| 2 | 2026-08-15 | montador-contexto | T-035 | correcao | corpo preenchido apos medicao: validate-outbox nega o .log.md (OUTBOX_DENIED) e a ferramenta o grava por fs sem consultar o enforcement; busca de duplicata refeita e corrigida contra OP-036, OP-047, OP-017, OP-039 e OP-048 | f48460490d66 |
| 3 | 2026-08-15 | arquiteto | drenagem da fila | reclassificacao | planContext deriva o companheiro linhagens/<pfx>/<id>.log.md como outbox_opcional, fechando a divergencia entre a allowlist e o que preparar-linhagem.js de fato grava (medido em T-035) | e5be913cd996 |
