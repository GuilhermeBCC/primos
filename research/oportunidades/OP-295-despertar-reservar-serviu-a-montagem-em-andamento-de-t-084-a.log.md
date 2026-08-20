---
id: research.historico.oportunidades-op-295-despertar-reservar-serviu-a-montagem-em-andamento-de-t-084-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-295-despertar-reservar-serviu-a-montagem-em-andamento-de-t-084-a.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-295-despertar-reservar-serviu-a-montagem-em-andamento-de-t-084-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-084 (montagem) | criacao | achado em T-084 (montagem): despertar --reservar serviu a montagem em andamento de T-084 a um segundo ator sem lease: agente-3 e agente-1 escreveram o mesmo manifesto-montagem.md na mesma rodada e a tabela de Arquivos saiu com 8 caminhos duplicados, que o build recusa com INVALID_MANIFEST | 656d43d9876f |
| 2 | 2026-08-20 | montador-contexto | T-084 (montagem) | correcao | corpo preenchido pelo montador de T-084: reproducao 3 do defeito de OP-222/OP-232, com a timeline medida, o modo de dano por soma (8 caminhos duplicados) e a busca de duplicata que a subordina a OP-232 | 0bb6e5eb87c2 |
| 3 | 2026-08-20 | montador-contexto | T-084 (montagem) | extensao | agente-3 acrescenta um quarto modo de dano medido na mesma rodada: o evento 000004 de T-084 fecha a montagem citando 'bundle ae2fd210', e o bundle publicado na pasta e 3ff301b5; o registro e append-only e portanto nao reparavel por edicao. Nenhuma outra secao foi alterada | 04dd80fe95d5 |
