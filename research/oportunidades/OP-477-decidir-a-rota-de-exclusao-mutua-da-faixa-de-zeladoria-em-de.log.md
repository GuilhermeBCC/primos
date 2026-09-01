---
id: research.historico.oportunidades-op-477-decidir-a-rota-de-exclusao-mutua-da-faixa-de-zeladoria-em-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-477-decidir-a-rota-de-exclusao-mutua-da-faixa-de-zeladoria-em-de.md
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# Histórico — OP-477-decidir-a-rota-de-exclusao-mutua-da-faixa-de-zeladoria-em-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | Z-012, rodada de zelador de agente-3 em 2026-08-26 | criacao | achado em Z-012, rodada de zelador de agente-3 em 2026-08-26: decidir a rota de exclusao mutua da faixa de zeladoria em despertar.js: a lease por fila exige tornar selecionar() assincrona (40 chamadas sincronas em operacao.test.js) e a rota alternativa de deduplicar por origem em oportunidades.js fecha so metade do dano medido em Z-012 | 631a8e22ebdc |
| 2 | 2026-08-26 | zelador | Z-012 promovido por agente-3 em 2026-08-26 | extensao | corpo preenchido na promocao de Z-012: oportunidade, por que vale, custo das duas rotas com a medicao nova (selecionar() sincrona, 40 chamadas em operacao.test.js), criterio de morte e busca de duplicata | 14369a4f1a93 |
| 3 | 2026-09-01 | arquiteto | OP-477/Z-012 | correcao | a exclusao mutua foi resolvida sem tornar selecionar assincrono: lease atomica na reserva e nova selecao da faixa seguinte para quem perde a corrida | 9e57c32bd235 |
