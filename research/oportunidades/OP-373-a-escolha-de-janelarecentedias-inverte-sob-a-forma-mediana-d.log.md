---
id: research.historico.oportunidades-op-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — OP-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | sistema | T-106 | criacao | achado em T-106: a escolha de janelaRecenteDias inverte sob a forma mediana de RC-T-072 achado 1: A(W) tem maximo interior em 3d com a media e e monotona ate 7d com a mediana, medido em RES-T-106 secao 8.2 e reproduzido no parecer | 7fc58e19128c |
| 2 | 2026-08-24 | arquiteto | manual | correcao | corpo preenchido por agente-1 (revisor-critico de T-106) ao encaminhar a proposta 3 da outbox: tabela das duas formas de A(W) reproduzida por execucao independente de replay.js | ea912a528f95 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 9de717042864 |
| 4 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | registrado no proprio codigo (LIMIARES.janelaRecenteDias) que a forma media x mediana esta contestada e recalibrar W sem resolver RC-T-072 achado 1 mede a escolha de forma, nao o fluxo. RC-T-106 e sobre o veredito FALTA DE DADO de T-106 (achado 1, distinto); a propria RC-T-106 confirma OP-373 como sobrevivente e correto (secao O que nao caiu) [encerrada com 1 parecer(es) bloqueante(s) aberto(s): RC-T-106] | b1d79d812fc9 |
| 5 | 2026-09-01 | planejador | conserto real em 2026-09-01, alinhamento de digest pos-Decisao | correcao | registro do texto final da secao Decisao, escrito apos o encerrar (que ja registrou o historico da mudanca de estado) | ebf3be758b6c |
