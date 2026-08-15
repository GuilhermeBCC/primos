---
id: research.historico.oportunidades-op-078-historico-js-conta-entradas-com-split-pipe-e-ignora-o-escape
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-078-historico-js-conta-entradas-com-split-pipe-e-ignora-o-escape.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-078-historico-js-conta-entradas-com-split-pipe-e-ignora-o-escape.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-037 | criacao | achado em T-037: historico.js conta entradas com split(pipe) e ignora o escape: titulo com barra vertical quebra a numeracao append-only, e a entrada 2 de OP-077 saiu numerada 1 | 1a42b818cb5e |
| 2 | 2026-08-15 | revisor-integrador | T-037 | correcao | corpo preenchido pelo revisor-integrador (agente-3): causa medida em historico.js:51, caso reproduzido em OP-077, comparacao com OP-074/075/076, criterio de morte e busca de duplicata | 84cb804f89b9 |
| 3 | 2026-08-15 | revisor-integrador | T-037 | correcao | secao 'Por que vale' estendida com a reprovacao de preflight por validar.js e com o desbloqueio pelo titulo; typo do regex de exemplo corrigido | e1e57dc0e97c |
| 4 | 2026-08-15 | arquiteto | drenagem da fila de nao-pesquisa | reclassificacao | readEntries passou a partir so em barra nao escapada, entao a numeracao append-only nao reinicia mais | dea0691cf2e8 |
