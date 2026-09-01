---
id: research.historico.labs-survey-3-faces-crt-lab
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/survey-3-faces-crt/lab.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — lab.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | migracao do conceito de lab | criacao | registra o lab legado como entidade da camada nova; conteudo permanece no legado e o objeto foi transcrito quando declarado | fd43561055fa |
| 2 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | origem_legada e o ponteiro que labs.js listar imprime e que diz onde o conteudo do lab realmente esta; apontava para obsidian/, renomeado para legacy/ no commit 425706c (2026-08-18), entao o ponteiro nao resolvia. Alvos conferidos em disco antes da troca. A procedencia datada da secao de formulacao nao foi tocada: ela cita as copias congeladas no bundle de T-034, que estao sob o caminho antigo. | 39ffdc9deda2 |
| 3 | 2026-08-30 | arquiteto | OP-061 | correcao | OP-061: a origem completa do lab nao foi preservada em fontes-legadas, portanto o marcador universal de ausencia foi substituido pela unica afirmacao sustentada: nenhum objeto foi localizado nas fontes atualmente declaradas. | d0291a929951 |
| 4 | 2026-08-31 | planejador | labs.js atualizar | correcao | campos atualizados: lab, objeto, origem-historico | 96ce1371190f |
| 5 | 2026-08-31 | planejador | labs.js encerrar | correcao | campos atualizados: lab, desfecho, encerramento, origem-historico, estado | fbc966e73087 |
