---
id: research.historico.labs-ramsey-isomorfismo-5v-lab
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/ramsey-isomorfismo-5v/lab.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — lab.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | migracao do conceito de lab | criacao | registra o lab legado como entidade da camada nova; conteudo permanece no legado e o objeto foi transcrito quando declarado | d236559db308 |
| 2 | undefined | diretor | labs.js atualizar (T-034) | correcao | objeto/criterio formulados pelo diretor (agente-1) em 2026-08-14, a partir do bundle de T-034 | 1e6cdaa03ed1 |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | origem_legada e o ponteiro que labs.js listar imprime e que diz onde o conteudo do lab realmente esta; apontava para obsidian/, renomeado para legacy/ no commit 425706c (2026-08-18), entao o ponteiro nao resolvia. Alvos conferidos em disco antes da troca. A procedencia datada da secao de formulacao nao foi tocada: ela cita as copias congeladas no bundle de T-034, que estao sob o caminho antigo. | ef24a678cd93 |
| 4 | 2026-11-08 | arquiteto | pedido do dono em chat, 2026-11-08 | correcao | Guilherme pediu validar se o FWL (C-089) funciona sempre e se e polinomial; teste testar-fwl.py mediu que nao e invariante a renomeacao e que nao separa pares CFI; registrado em Tecnicas descartadas para ninguem repetir | 81d67ae7e25b |
| 5 | 2026-11-08 | arquiteto | pedido do dono em chat, 2026-11-08 | correcao | a semente citada no registro do FWL ganhou a marca de onde vem (o proprio script), pedida pelo gancho de numeros sem fonte | a38592b5c06b |
| 6 | 2026-11-09 | arquiteto | pedido do dono em chat, 2026-11-09 | correcao | Guilherme pediu corrigir o FWL para sempre funcionar; registra a correcao em duas camadas (invariante polinomial + busca exata), o que ela resolve e o que nao resolve (polinomial e completo ao mesmo tempo continua em aberto) | eebe83f3c9d3 |
