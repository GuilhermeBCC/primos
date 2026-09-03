---
id: research.historico.oportunidades-op-568-a-taxonomia-de-classe-defeito-cobre-defeito-cientifico-e-nao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-568-a-taxonomia-de-classe-defeito-cobre-defeito-cientifico-e-nao.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — OP-568-a-taxonomia-de-classe-defeito-cobre-defeito-cientifico-e-nao.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | Z-043, conserto da emissao da retrospectiva, 2026-09-02 | criacao | achado em Z-043, conserto da emissao da retrospectiva, 2026-09-02: a taxonomia de classe_defeito cobre defeito cientifico e nao operacional, e createOpportunity resolve a raiz por constante: as duas coisas juntas mantiveram a emissao da retrospectiva morta por 20 dias sem teste que visse | 0318d70f9e13 |
| 2 | 2026-09-02 | auditoria-externa | Z-043, conserto da emissao da retrospectiva, 2026-09-02 | extensao | corpo preenchido no mesmo turno da criacao: a cronologia que mostra a emissao morta desde 2026-08-13, a reescrita do diagnostico anterior (a dedup por chave e a jusante, nao a causa), o precedente F11 da zeladoria, e o risco de mexer em reserveId | 086339c7b855 |
| 3 | 2026-09-02 | auditoria-externa | revisao adversarial de Z-043, 2026-09-02 | correcao | correcao: a secao afirmava reescrever o diagnostico anterior e que a deduplicacao estava a jusante; as duas sao falsas, a dedup roda antes de criar no laco e as causas sao independentes, e o defeito era latente porque ninguem passa --emitir (OP-569) | 4aa51755acb3 |
| 4 | 2026-09-03 | planejador | OP-568, triagem em 2026-09-03 | reclassificacao | triagem: reserveId sob lock e compartilhado por agentes ativos agora, requer rito completo | d90f81040618 |
