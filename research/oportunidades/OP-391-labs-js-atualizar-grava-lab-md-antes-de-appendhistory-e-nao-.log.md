---
id: research.historico.oportunidades-op-391-labs-js-atualizar-grava-lab-md-antes-de-appendhistory-e-nao-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-391-labs-js-atualizar-grava-lab-md-antes-de-appendhistory-e-nao-.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-391-labs-js-atualizar-grava-lab-md-antes-de-appendhistory-e-nao-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-048 (RES-T-048 4.4 M1), reproduzido por agente-2 no parecer RC-T-048 | criacao | achado em T-048 (RES-T-048 4.4 M1), reproduzido por agente-2 no parecer RC-T-048: labs.js atualizar grava lab.md antes de appendHistory e nao faz rollback: encerrar sem lab.log.md sai com exit=1, imprime 'historico ausente', e deixa o lab encerrada/abandonada em disco sem nenhum registro | c9289f48c6ce |
| 2 | 2026-08-25 | revisor-critico | T-048 | extensao | corpo preenchido por agente-2 (revisor-critico) no mesmo ato do parecer RC-T-048: oportunidade, por que vale com o comando que mediu, custo e criterio de morte | 22ab57268356 |
| 3 | 2026-08-25 | arquiteto | OP-391 | correcao | A escrita de lab passou a validar o ledger antes da mutacao e a restaurar o conteudo anterior se o append falhar; a regressao confere ausencia de efeito na falha. | c6528c030d7b |
