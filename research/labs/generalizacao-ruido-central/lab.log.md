---
id: research.historico.labs-generalizacao-ruido-central-lab
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/generalizacao-ruido-central/lab.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — lab.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | migracao do conceito de lab | criacao | registra o lab legado como entidade da camada nova; conteudo permanece no legado e o objeto foi transcrito quando declarado | 4eac300ce53b |
| 2 | undefined | diretor | labs.js atualizar (T-034) | correcao | objeto/criterio formulados pelo diretor (agente-1) em 2026-08-14, a partir do bundle de T-034 | 3541fd30e52b |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | origem_legada e o ponteiro que labs.js listar imprime e que diz onde o conteudo do lab realmente esta; apontava para obsidian/, renomeado para legacy/ no commit 425706c (2026-08-18), entao o ponteiro nao resolvia. Alvos conferidos em disco antes da troca. A procedencia datada da secao de formulacao nao foi tocada: ela cita as copias congeladas no bundle de T-034, que estao sob o caminho antigo. | bff6e22ad9a1 |
| 4 | 2026-08-31 | planejador | labs.js encerrar | correcao | campos atualizados: lab, desfecho, encerramento, origem-historico, estado | 2de4355719c1 |
| 5 | 2026-11-23 | revisor-integrador | T-288 (OP-983, RC-T-288) | extensao | nota datada 2026-11-23 apos o Criterio de encerramento: a soma telescopica C_k = soma C(1/j) raiz(j/k) nao vale (telescopagem.js reexecutado, saida identica: -4,43 por cento em k=3 a -11,88 por cento em k=7 contra a forma e a medida); causa pelos primos em (raiz(jn), raiz(kn)] marcada como leitura; valores empiricos de N=10.000 acima da forma em k=2..6 por node -e; desfecho absorvida e texto do criterio nao alterados, defeito em OP-983; atualizado_em 2026-11-23 | 426c2a2958f8 |
