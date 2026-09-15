---
id: research.historico.oportunidades-op-586-parecer-nao-grava-autor-rc-t-066-voltou-com-parecer-autor-nu
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-586-parecer-nao-grava-autor-rc-t-066-voltou-com-parecer-autor-nu.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-586-parecer-nao-grava-autor-rc-t-066-voltou-com-parecer-autor-nu.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-066 / RC-T-066 | criacao | achado em T-066 / RC-T-066: parecer nao grava autor: RC-T-066 voltou com parecer_autor null e a entrega atribuiu a RC-T-066 o ator errado | 243bae2bda57 |
| 2 | 2026-09-03 | revisor-critico | agente-3 / faixa 7 de T-066 | correcao | corpo preenchido e a afirmacao central corrigida no mesmo ato: o titulo e a primeira versao diziam que revisao-critica.js nao grava o autor, e isso e falso — revisao-critica.js:201 grava 'ator:' e despertar.js:762 o le. O criterio de morte que eu mesmo escrevi disparou ao ser conferido. O defeito real, medido, e de acervo e nao de codigo: 24 dos 99 pareceres 'aberta' sao anteriores ao campo e nao o tem, RC-T-066 entre eles, e para esses a ordem de faixa 7 sai com parecer_autor null. Afirmacao errada deixada visivel no corpo porque o titulo no nome do arquivo nao muda. | 2e302813df15 |
| 3 | 2026-09-15 | arquiteto | OP-586 | correcao | Implementa alternativa ii da OP: ordem explicita autoria desconhecida e impossibilidade de conferir §13, sem inferir autor de evento de bloqueio. Regressao cobre campo presente e ausente. | 7565ac5c086f |
| 4 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/despertar.js — Alternativa ii prevista no item concluida: ausencia de ator produz aviso destacado e exige reconciliacao antes de invocar permissao de autoria. Teste Z-045 com ator presente e ausente passou sem skips. Nao houve backfill nem reescrita de T-066; limite historico declarado na decisao. | 1570a2bef5b2 |
