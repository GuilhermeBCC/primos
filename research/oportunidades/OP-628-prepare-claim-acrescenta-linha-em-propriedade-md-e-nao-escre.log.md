---
id: research.historico.oportunidades-op-628-prepare-claim-acrescenta-linha-em-propriedade-md-e-nao-escre
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-628-prepare-claim-acrescenta-linha-em-propriedade-md-e-nao-escre.md
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Histórico — OP-628-prepare-claim-acrescenta-linha-em-propriedade-md-e-nao-escre.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-06 | sistema | T-127 | criacao | achado em T-127: prepare-claim acrescenta linha em propriedade.md e nao escreve a entrada de propriedade.log.md: todo executor que preparar claim deixa o aviso 'mudou fora do protocolo' e nao pode consertar | 0a8d22ce279b |
| 2 | 2026-09-06 | revisor-critico | T-127 | extensao | corpo preenchido por agente-3 (revisor-critico) ao confirmar as propostas da outbox de T-127 | 080c1b093ff7 |
| 3 | 2026-09-14 | arquiteto | oportunidades.js encerrar | reclassificacao | artefato: research/ferramentas/migrar.js; research/testes/nucleo.test.js; research/migracao/propriedade.log.md — Z-072 ja instalou registrarHistoricoDoManifesto em prepareClaim e prepareRetraction e reconciliou o passivo na entrada 37 de propriedade.log.md. Acrescentada regressao de OP-628: prepara C-046 em raiz temporaria, exige zero avisos do validador, segunda entrada com origem migrar.js prepare-claim C-046 e digest igual ao SHA-256 independente do manifesto. node --test --test-name-pattern preparacao research/testes/nucleo.test.js passou; a guarda anterior ok=true nao cobria avisos de deriva. | e364b6b6b7d7 |
