---
id: research.historico.zeladoria-z-073-recertificar-js-regrava-hash-legado-sem-guarda-de-fase-e-em-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-073-recertificar-js-regrava-hash-legado-sem-guarda-de-fase-e-em-.md
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Histórico — Z-073-recertificar-js-regrava-hash-legado-sem-guarda-de-fase-e-em-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-11 | sistema | T-136 (RES-T-136 secao 3.3; proposta 2 de PROP-T-136, confirmada por agente-2) | criacao | achado em T-136 (RES-T-136 secao 3.3; proposta 2 de PROP-T-136, confirmada por agente-2): recertificar.js regrava hash_legado sem guarda de fase, e em migrada isso troca o que o digest certifica | 7ce0f4c156c7 |
| 2 | 2026-09-11 | agente-2 | T-136 revisor-critico | extensao | corpo preenchido com o defeito (arquivo e linhas) e o menor conserto, a partir de RES-T-136 secao 3.3 e da proposta 2 de PROP-T-136 | e08454ad7280 |
| 3 | 2026-09-11 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: recertificar.js agora separa as linhas por fase antes de calcular divergentes e dossies: FASES_NAO_RECERTIFICAVEIS = {migrada}, que nunca tem hash_legado nem legado_registry_sha256 regravados; o retorno traz 'puladas' (entidade, fase, diverge) e a CLI imprime quantas pulou e quais o portao vai acusar. Teste Z-073 em research/testes/operacao.test.js. Dry-run no REGISTRY hoje: 89 preparada, 0 puladas, nada a fazer. | d9d756e3cc19 |
