---
id: research.historico.oportunidades-op-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | dono | criacao | achado em dono: C-090 esta CONFIRMED em R3 por evidencia_computacional, e o unico artefato que ele cita (generate_plots.py) nao existe no repositorio; os geradores de OP-591 regeneram o resultado e podem consertar o claim em vez de competir com ele | aae442f60ea3 |
| 2 | 2026-09-04 | dono | manual | correcao | preenchimento do corpo pelo dono: generate_plots.py medido como ausente, o paralelo com os tres SHD que tem parecer bloqueante pelo mesmo defeito, a proposta de que os geradores de OP-591 consertem C-090 em vez de competir com ele, e a declaracao de que sou parte interessada e de que OP-591 ja errou tres vezes nesta mesma linha | 37c730ec7736 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: premissa movida (T-144 recuperou generate_plots.py) e sem runtime Python na maquina para a verificacao restante; reabrir com escopo reduzido quando houver Python | 1cc0db7115df |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | correcao | precisao na decisao do planejador-g1: ha Python 3.11 instalado sem numpy; a afirmacao de ausencia de runtime passa a ser ausencia de numpy e scipy | 57044f8ad2a2 |
