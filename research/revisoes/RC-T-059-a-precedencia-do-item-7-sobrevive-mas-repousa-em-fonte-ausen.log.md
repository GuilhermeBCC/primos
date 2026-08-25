---
id: research.historico.revisoes-rc-t-059-a-precedencia-do-item-7-sobrevive-mas-repousa-em-fonte-ausen
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-059-a-precedencia-do-item-7-sobrevive-mas-repousa-em-fonte-ausen.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — RC-T-059-a-precedencia-do-item-7-sobrevive-mas-repousa-em-fonte-ausen.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | arquiteto | manual | criacao | parecer de merito de T-059 por agente-3: severidade maior, 1 achado maior (fonte de precedencia ausente do bundle e nao auditavel) e 3 menores; 4 propostas admitidas (OP-263, OP-264, T-079, T-080), 1 recusada por numero falso no titulo | 6283c7ee9e83 |
| 2 | 2026-08-25 | revisor-critico | parecer resolvida por agente-3 | extensao | Os quatro menores consertos do parecer foram enactados e reconferidos linha a linha na outbox atual (blob de 2026-08-25 03:27, dois ciclos de devolucao depois do parecer): achado 1 — resultado.md:56-70 e :482-484 qualificam a conclusao como 'cobertura indicada, nao certificada nesta montagem' e mantem C-093 candidato; achado 2 — 763 virou 134 em resultado.md:407 e propostas.md:43,58; achado 3 — resultado.md:88-95 restaura a transcricao em ingles e rotula a versao em portugues como 'Traducao (minha, nao verbatim)'; achado 4 — resultado.md:294-295 recuam as duas celulas para 'o grep dirigido nao retornou X; o corpo nao foi lido'. A causa raiz do achado 1 tambem caiu fora da tarefa, que e o que OP-100 mede como nao reavaliado: OP-265 foi encerrada em 2026-08-24 por T-079, que instalou research/evidencias/externas/PREC-C093-item7-xylouris-2007.md com URL, sha256 do PDF (7116221a689c...), extrato e linhas, e registrou o PDF externo nas Exclusoes. A metade do menor conserto do achado 1 que pedia listar Xylouris nas Exclusoes de bundle/prova-contexto.md continua nao feita (linhas 62-70 seguem so com os dois Erdos), e permanece assim de proposito: o bundle esta congelado desde 2026-08-20 e nao e do executor, e o rastro permanente que ela buscava ja existe em PREC-C093. | 0b1ab8297cab |
