---
id: research.historico.oportunidades-op-607-auditargrep-de-busca-literal-js-responde-seguro-true-para-co
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-607-auditargrep-de-busca-literal-js-responde-seguro-true-para-co.md
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Histórico — OP-607-auditargrep-de-busca-literal-js-responde-seguro-true-para-co.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-05 | sistema | T-150 (RC-T-150, Achado 2, reproduzido por agente-3 no degrau 7) | criacao | achado em T-150 (RC-T-150, Achado 2, reproduzido por agente-3 no degrau 7): auditarGrep de busca-literal.js responde seguro:true para comandos grep que abortam: 5 grafias medidas, porque flag de valor grudado (-C1, -A3, -B2, -m2) faz pular o argumento seguinte | e6518b2b5121 |
| 2 | 2026-09-05 | revisor-critico | T-150 (degrau 7, fechamento de RC-T-150, agente-3) | extensao | corpo preenchido pelo revisor-critico que reproduziu o Achado 2 de RC-T-150 por caminho proprio antes de fechar o parecer: a criacao grava so o esqueleto, e Oportunidade, Por que vale (com as 5 grafias medidas e a trava de sequenciamento de T-152), Custo, Criterio de morte e Busca de duplicata saem da medicao desta rodada, nao do parecer | 28dbfa187eda |
| 3 | 2026-09-14 | arquiteto | OP-607 | extensao | Reconcilia estado aberto com conserto de T-152 e parecer existente; quatro regressões atuais passaram, incluindo cinco grafias e controles sanos, sem estender a baixa a OP-606/OP-611. | b1d464d6b12c |
| 4 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/busca-literal.js — Absorvida em T-152, conferida no item 1 de O que nao caiu de RC-T-152. node --test --test-name-pattern 'OP-607\|RC-T-150 achado 3' research/testes/busca-literal.test.js: 4 pass, 0 fail, 0 skips; cobre cinco grafias, controles sanos e -e grudado. Criterio de morte 1 satisfeito no codigo vivo. OP-606/OP-611 permanecem pendentes. | 20bc524864d2 |
