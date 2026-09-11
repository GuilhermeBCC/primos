---
id: research.historico.zeladoria-z-072-migrar-js-prepare-claim-e-prepare-retraction-escrevem-resear
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-072-migrar-js-prepare-claim-e-prepare-retraction-escrevem-resear.md
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Histórico — Z-072-migrar-js-prepare-claim-e-prepare-retraction-escrevem-resear.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-11 | sistema | T-132 montagem, agente-3, 2026-09-11 | criacao | achado em T-132 montagem, agente-3, 2026-09-11: migrar.js prepare-claim e prepare-retraction escrevem research/migracao/propriedade.md sem appendHistory: desde cbb821fd (2026-09-06, 5 linhas C-043/C-092/C-093/C-094/C-112) validar.js avisa que propriedade.md mudou fora do protocolo | c43e5464759c |
| 2 | 2026-09-11 | agente-cientifico | T-132 | extensao | corpo preenchido por agente-3: migrar.js:113 e :233 gravam propriedade.md sem appendHistory; ultima entrada do log e a #36 (2026-08-31) e cbb821fd (2026-09-06) inseriu 5 linhas sem historico; menor conserto e appendHistory apos os dois atomicWrite mais entrada de correcao | 00924bfc1269 |
| 3 | 2026-09-11 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: migrar.js prepareClaim e prepareRetraction passam a chamar appendHistory depois de gravar propriedade.md (helper registrarHistoricoDoManifesto, fora do try que desfaz o dossie, retorno historico: {gravado, erro?} e aviso em stderr, mesmo contrato de promote); os dois ramos exercitados em sandbox (digest do log bate apos prepare-claim e prepare-retraction; log ausente devolve gravado:false sem desfazer). Entrada #37 em propriedade.log.md registra as 5 linhas de cbb821fd, conferidas contra o digest 3aa7ad8aa3ff da #36 em cbb821fd^; historico.js deriva nao lista mais propriedade.md | 422655bfd0bd |
