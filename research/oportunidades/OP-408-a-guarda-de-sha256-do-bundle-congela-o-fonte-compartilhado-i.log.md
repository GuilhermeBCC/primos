---
id: research.historico.oportunidades-op-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-072 | criacao | achado em T-072: a guarda de sha256 do bundle congela o fonte compartilhado inteiro: retrospectiva.js divergiu f565a7a6 -> 22639b1c por uma edicao alheia (secao '## Nao aplicado', +60 linhas) enquanto T-072 esperava na fila, e a tarefa trava embora as duas regioes que ela pode editar (severidade em :503 e EMITEM em :543) sejam byte-identicas ao congelado | 799a750dcacb |
| 2 | 2026-08-25 | arquiteto | preflight | correcao | O wikilink curto OP-361 nao resolvia no validador; foi substituido pelo caminho canonico sem alterar a substancia do achado concorrente. | 9c4569951ccd |
| 3 | 2026-08-25 | agente-cientifico | T-072 | extensao | corpo preenchido pelo executor de T-072 no ato do bloqueio: medicao do sha256 divergente, regioes autorizadas byte-identicas, saida barata de remontagem e delimitacao contra OP-361 | 9c4569951ccd |
| 4 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 94f177a96777 |
| 5 | 2026-09-01 | planejador | OP-408, triagem em 2026-09-01 | reclassificacao | bloqueada: remontar T-072 exige ciclo de lease/montagem/execucao da tarefa, ja investido por agente-1, fora do escopo desta rodada de edicao de arquivo | 7135b1e63592 |
| 6 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; nota datada: criterio de morte lido contra o fato medido apos a remontagem de T-072 (OP-810); a saida cara nao vira tarefa; encerramento fica com quem encerra | 3e73b9127b10 |
