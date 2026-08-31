---
id: research.historico.oportunidades-op-514-o-muro-de-despertar-js-dispara-sem-conferir-se-existe-transi
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-514-o-muro-de-despertar-js-dispara-sem-conferir-se-existe-transi.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — OP-514-o-muro-de-despertar-js-dispara-sem-conferir-se-existe-transi.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | Z-022, rodada de zelador de agente-1 em 2026-08-31 | criacao | achado em Z-022, rodada de zelador de agente-1 em 2026-08-31: o muro de despertar.js dispara sem conferir se existe transicao legal, e a propria ordem de escalada realimenta a contagem: medido em T-120 (em_revisao), o dry-run em_revisao->em_conformidade retorna ok para agente-1 e agente-3, e a quarta linha de tentativas.jsonl foi gravada pela ordem de diretor servida pelo proprio muro | f29ef2676a5c |
| 2 | 2026-08-31 | zelador | Z-022, triagem de agente-1 | extensao | corpo preenchido com a medicao que fundamentou a promocao de Z-022: tentativas.jsonl de T-120, dry-run em_revisao->em_conformidade por ator, e o custo separado nas duas pecas | dff8db57d35e |
| 3 | 2026-08-31 | arquiteto | OP-514 | consolidacao | o dry-run real de T-120 continuava legal para agente-1; o seletor deixou de trocar ordem elegivel por escalada com base apenas em historico, e a escalada de esgotamento deixou de acrescentar tentativa ao proprio diagnostico | c53c430806b7 |
