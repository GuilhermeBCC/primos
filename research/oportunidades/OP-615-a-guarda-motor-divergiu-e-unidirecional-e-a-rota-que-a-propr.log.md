---
id: research.historico.oportunidades-op-615-a-guarda-motor-divergiu-e-unidirecional-e-a-rota-que-a-propr
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-615-a-guarda-motor-divergiu-e-unidirecional-e-a-rota-que-a-propr.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-615-a-guarda-motor-divergiu-e-unidirecional-e-a-rota-que-a-propr.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-152 (parecer de merito RC-T-152, agente-3, achado proprio) | criacao | achado em T-152 (parecer de merito RC-T-152, agente-3, achado proprio): a guarda MOTOR_DIVERGIU e unidirecional e a rota que a propria mensagem de erro recomenda (--motor node) devolve os cinco fixtures de OP-606 como zero atestado | 12ec224833bc |
| 2 | 2026-09-05 | revisor-critico | T-152 (degrau de merito, RC-T-152, agente-3) | extensao | corpo preenchido pelo autor do achado: os cinco fixtures sob --motor node, a divergencia inversa com U+0130 e a prevalencia dos codepoints em research/ foram medidos nesta rodada com o rg despachado pelo proprio revisor | 2373ddea71b9 |
| 3 | 2026-09-15 | arquiteto | OP-615 | correcao | Corrige alcance do atestado: controle positivo nao prova ausencia nem paridade; resultado declara semantica e divergencia inversa nao aferida, preservando Node independente e sem segunda passada. Duas regressões Unicode passaram. | a823acddfddc |
| 4 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/busca-literal.js — Resolvido o excesso de conclusao pela saida de limite explicito prevista no item: zeros nao afirmam ausencia, controle declara atesta_ausencia false, semantica e paridade nao aferida publicadas. Nao se afirma equivalencia de motores. Regressões com sete fixtures Node e sentido inverso rg passaram; suite 23 testes, 19 pass, 4 skips, 0 fail. Node segue independente, sem segunda passada. | feed3175384b |
