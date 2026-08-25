---
id: research.historico.revisoes-rc-t-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — RC-T-086-a-etapa-6-se-declara-remedida-e-nao-remedida-na-mesma-saida.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | revisor-critico | manual | criacao | Registra parecer de mérito adversarial após reprodução integral da T-086: contagens, baseline e âncoras reproduzidos; detectada somente contradição menor no rótulo da etapa 6. | 8fe63c830171 |
| 2 | 2026-08-25 | revisor-critico | parecer resolvida por agente-1 | extensao | Achado 1 (menor, unico do parecer) consertado na reentrega do evento 000013 e conferido nesta rodada contra o blob atual: o rotulo contraditorio da etapa [6] nao existe mais. codigo/verificacao-kummer-estendida.py:598 apura as fontes ANTES de imprimir e emite '[6] ETAPA TENTADA; %d FONTES AUSENTES; NAO REMEDIDA NESTA RODADA'; o ramo :601 com 'remedido neste programa' so roda quando as fontes existem. A saida persistida em tabelas/saida-verificacao.txt:193 traz exatamente '[6] ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA'. O menor conserto que o parecer pediu foi aplicado literalmente. As medicoes que o parecer confirmou seguem intactas no mesmo blob: 13320/1982700 (:130), 3690/1982700 (:131), baseline 9913500 com 0 divergencias (:159) e ancoras TODAS OK (:50). | 75d708fbde12 |
