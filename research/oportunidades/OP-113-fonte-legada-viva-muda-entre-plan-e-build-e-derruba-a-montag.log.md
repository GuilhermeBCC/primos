---
id: research.historico.oportunidades-op-113-fonte-legada-viva-muda-entre-plan-e-build-e-derruba-a-montag
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-113-fonte-legada-viva-muda-entre-plan-e-build-e-derruba-a-montag.md
criado_em: 2026-08-16
atualizado_em: 2026-08-26
---

# Histórico — OP-113-fonte-legada-viva-muda-entre-plan-e-build-e-derruba-a-montag.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-044 (agente-1, montador-contexto) | criacao | achado em T-044 (agente-1, montador-contexto): fonte legada viva muda entre plan e build e derruba a montagem inteira com HASH_MISMATCH: em T-044 um autocommit reescreveu REGISTRY.md 2 min depois do plan e o plano de 41 fontes teve de ser refeito | 7cddb6122244 |
| 2 | 2026-08-16 | montador-contexto | manual | correcao | corpo preenchido pelo montador que mediu o caso: os dois sha256 de REGISTRY.md com o commit acf5da6 entre eles, as tres rotas de conserto, e busca de duplicata contra OP-101, OP-026, OP-095, OP-103, OP-098, OP-037 e OP-112 | 63e484123913 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 70a9d1c91e53 |
| 4 | 2026-08-26 | arquiteto | OP-113 | correcao | encerrada com refresh idempotente que atualiza hashes após conferência sem regenerar nem apagar decisões manuais do manifesto | f388a413ceb0 |
