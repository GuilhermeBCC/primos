---
id: research.historico.oportunidades-op-580-bloqueios-indexa-parecer-por-igualdade-exata-de-alvo-e-ignor
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-580-bloqueios-indexa-parecer-por-igualdade-exata-de-alvo-e-ignor.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-580-bloqueios-indexa-parecer-por-igualdade-exata-de-alvo-e-ignor.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | RC-T-128 achado 3, reverificado por agente-1 em 2026-09-03 | criacao | achado em RC-T-128 achado 3, reverificado por agente-1 em 2026-09-03: bloqueios() indexa parecer por igualdade exata de alvo e ignora alvo em faixa: o portao PARECER_BLOQUEANTE_ABERTO de migrar.js e o backstop validateCriticalReviews compartilham o mesmo ponto cego | be7263a0622a |
| 2 | 2026-09-03 | revisor-critico | agente-1, fechamento de RC-T-128 | extensao | corpo preenchido no ato da criacao: achado reverificado de RC-T-128 transcrito com arquivo, linha, criterio de morte e busca de duplicata | 75a3a338309f |
| 3 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/revisao-critica.js; research/ferramentas/migrar.js; research/ferramentas/validar.js; research/testes/nucleo.test.js — Portao de promocao e backstop agora consultam bloqueiosDoAlvo, que aplica alvoCobre ao mesmo indice sem expandir faixas. Regressao em node --test --test-name-pattern promover research/testes/nucleo.test.js passou: parecer TST-000..TST-002 impede TST-001 com PARECER_BLOQUEANTE_ABERTO e acusa entidade migrada no validador; faixa externa e prefixo C nao bloqueiam TST; faixa resolvida permite promocao. Causa-raiz corrigida nas duas portas. | 971e9188dbe4 |
