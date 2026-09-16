---
id: research.historico.oportunidades-op-744-preflight-avisa-que-rc-t-158-mudou-fora-do-protocolo-arquivo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-744-preflight-avisa-que-rc-t-158-mudou-fora-do-protocolo-arquivo.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-744-preflight-avisa-que-rc-t-158-mudou-fora-do-protocolo-arquivo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | npm run research:preflight rodado por agente-3 no rito de conformidade de T-158, 2026-09-16 | criacao | achado em npm run research:preflight rodado por agente-3 no rito de conformidade de T-158, 2026-09-16: preflight avisa que RC-T-158 mudou fora do protocolo: arquivo vivo tem sha256 1ba36683a511 e o log tem uma unica entrada de criacao com digest_depois 67e84eacd3e3, e nenhuma oportunidade carrega este aviso | 25cf206f3bb2 |
| 2 | 2026-09-15 | agente-3 | manual | extensao | corpo preenchido (Oportunidade, Por que vale, Custo estimado, Criterio de morte, Busca de duplicata) apos oportunidades.js criar | 29d14b074264 |
| 3 | 2026-09-15 | arquiteto | OP-744 | consolidacao | Reconstrucao do molde vazio reproduziu exatamente o digest inicial; acrescentada entrada retrospectiva que explica o preenchimento do parecer, preservando corpo e entrada 1. Preflight deixou de avisar RC-T-158, sem julgar seu merito. | e89e8f00d07a |
| 4 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/revisoes/RC-T-158-portao-regeneracao-aceita-item-cujo-produz-declarado-nunca-f.log.md — Historico reconciliado por entrada append-only 2 apos reproduzir digest do molde inicial; corpo do parecer e entrada 1 preservados, diff contra primeiro commit vazio e preflight sem aviso RC-T-158. | 92468d3da5b6 |
