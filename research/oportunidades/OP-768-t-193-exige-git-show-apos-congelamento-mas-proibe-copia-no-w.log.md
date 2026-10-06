---
id: research.historico.oportunidades-op-768-t-193-exige-git-show-apos-congelamento-mas-proibe-copia-no-w
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-768-t-193-exige-git-show-apos-congelamento-mas-proibe-copia-no-w.md
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# Histórico — OP-768-t-193-exige-git-show-apos-congelamento-mas-proibe-copia-no-w.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-23 | sistema | T-193 | criacao | achado em T-193: T-193 exige git show apos congelamento, mas proibe copia no working tree e papel restringe execucao ao bundle | 002618ec4c62 |
| 2 | 2026-09-23 | agente-cientifico | T-193 | correcao | Documentar comandos e conflito entre fonte historica obrigatoria, proibicao de copia e isolamento do bundle que impede executar T-193 | 786c1dd9c7d2 |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita sem tarefa: o conserto e reescopo de T-193 (viva, bloqueada) pelo diretor; tarefa nova duplicaria T-193 | e5189257e421 |
| 4 | 2026-10-02 | planejador | triagem por planejador-g1, rodada 2026-10-02 | reclassificacao | triada por planejador-g1; nota datada: OP-813 virou tarefa de extracao sem incluir os quatro artefatos de T-193, com o motivo e a rota que fica medida para o diretor | 44fa457564b4 |
| 5 | 2026-10-06 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-193/eventos/000005-tarefa-transicao.md — agente-2: criterio de morte de OP-768 reconferido no ato e nao disparou. (a) git cat-file blob <hash> \| cmp - outbox/artefatos-recuperados/<nome> nos quatro blobs ec1f4bb4, f7f573ce, 78d31f3b, d1ee4393 -> cmp_ok=4, e grep -oE dos quatro hashes em research/tarefas/T-193/bundle/instrucoes.md -> 4 distintos: os blobs foram nomeados por hash antes do congelamento, entao a etapa 1 leu objeto congelado por endereco de conteudo, nao fonte nao congelada; (b) git status --short legacy obsidian fontes-legadas research/evidencias \| wc -l -> 0: nada restaurado no caminho original. O conflito que a OP pedia ao diretor resolver foi decidido pelo reescopo do evento 000005 (artefato produzido por agente-1, ator do evento) e a rota foi executada por agente-3 (evento 000010); quem encerra (agente-2) nao produziu nenhum dos dois. T-193 nao declara OP-768 como origem (origem OP-742). Resto conhecido: tarefa.md vivo ainda traz a instrucao antiga, registrado em OP-859 | 750ffc17b434 |
