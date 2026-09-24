---
id: research.historico.revisoes-rc-t-184-res-t-184-diz-que-so-os-7-indecidiveis-decidem-o-ramo-2-de-t
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-184-res-t-184-diz-que-so-os-7-indecidiveis-decidem-o-ramo-2-de-t.md
criado_em: 2026-09-23T16:20:18-03:00
atualizado_em: 2026-09-23T16:20:18-03:00
---

# Histórico — RC-T-184-res-t-184-diz-que-so-os-7-indecidiveis-decidem-o-ramo-2-de-t.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-23T16:20:18-03:00 | revisor-critico | research/tarefas/T-184/outbox/resultado.md | criacao | parecer RC-T-184 criado para T-184 por agente-1 | c0da4615ca84 |
| 2 | 2026-09-23 | revisor-critico | T-184 | extensao | corpo do parecer escrito por agente-1: 1 achado maior (C-066 omitido dos casos que decidem o ramo 2) e 2 menores (anomalia 1 resolvida por wc -l = 788; C-002 grandeza rotulada celula e L62 que imprime probabilidade), com o que nao caiu | 4a65f31963da |
| 3 | 2026-09-23T21:02:50-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | reentrega de agente-2 (evento 000013) enactou os tres consertos, conferidos por agente-1 com comando: (1) sec. 2 L103-109 e sec. 7 L246-256 nomeiam C-066 entre os 8 casos que decidem o ramo 2 e dizem por que T-195 nao o decide; (2) sec. 8 anomalia 1 corrigida para 788 (git cat-file -p 3d1a218e5fe0 \| wc -l = 788; cat-file -s = 32749); (3) C-002 rotulado enunciado (REGISTRY congelado L90 por grep -n) e L62 retirada do suporte. Pre-registro intacto (tr -d CR \| head -c 4269 \| sha256sum = 95c8bf80...907b4b); git diff d022847b c4c04b11 mostra que nenhum veredito da tabela da sec. 5 mudou. | 8576c6a7f59d |
