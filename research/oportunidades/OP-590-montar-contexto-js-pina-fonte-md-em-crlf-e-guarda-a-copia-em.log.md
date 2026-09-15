---
id: research.historico.oportunidades-op-590-montar-contexto-js-pina-fonte-md-em-crlf-e-guarda-a-copia-em
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-590-montar-contexto-js-pina-fonte-md-em-crlf-e-guarda-a-copia-em.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-590-montar-contexto-js-pina-fonte-md-em-crlf-e-guarda-a-copia-em.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | T-120, rito de conformidade por sub-agente-2-f | criacao | achado em T-120, rito de conformidade por sub-agente-2-f: montar-contexto.js pina fonte .md em CRLF e guarda a copia em LF: 2 dos 51 pinos de bundle/prova-contexto.md de T-120 nao conferem sobre os bytes que o proprio bundle armazena, e o conserto de OP-437 escopou fora as fontes .md | 2565902caa9e |
| 2 | 2026-09-04 | revisor-integrador | T-120, rito de conformidade por sub-agente-2-f | extensao | corpo da oportunidade preenchido: os 51 pinos de bundle/prova-contexto.md de T-120 recomputados (49 conferem, 2 nao), causa provada por reinsercao de CR, escopo disjunto de OP-437 e busca de duplicata | ed9e681235a5 |
| 3 | 2026-09-15 | arquiteto | OP-590 | extensao | Revalidacao com bundle sintetico novo e Markdown CRLF mostra preservacao byte a byte e pinos conferindo; registra alcance do teste sem reescrever bundle historico nem alegar censo de configuracoes Git. | 5af98d433856 |
| 4 | 2026-09-15 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/testes/operacao.test.js — Cenario de fonte Markdown CRLF nao reproduz na montagem atual: regressao OP-590 monta bundle novo, confere todas as duas fontes e compara bytes CRLF preservados, 1 pass sem skips. textFile preserva Buffer e prova publica hashes bruto/congelado. T-120 historico permanece intacto, com divergencia documentada na OP; nao se afirma reparo dos pinos antigos. | 9f4b29ff6b0a |
