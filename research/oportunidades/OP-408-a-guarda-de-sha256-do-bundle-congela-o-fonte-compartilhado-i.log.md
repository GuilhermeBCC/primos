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
| 7 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | DECIDIDO SOB INFORMACAO ABSENTE (AGENTS.md 2.12 item 2), por ordem do dono em chat em 2026-12-10 ("Sim, arquivar"), dada depois de ele saber da ambiguidade do criterio de morte; a ordem escolhe a leitura pela letra da primeira metade do criterio (o diff entre o congelado novo e o antigo toca a definicao do achado gargalo-espera-recente) e nao pela clausula "isto e, se a divergencia nao for alheia ao objeto da tarefa". O QUE MUDOU: remontado o bundle de T-072, o congelado antigo (git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js \| sha256sum = f565a7a6c8c7...) difere do novo (sha256sum research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js = aa59305547cf...) por uma linha na definicao do achado, a insercao de papel_alvo: "planejador", vinda da Z-043 (git log --oneline -S em retrospectiva.js: commit 1c3e62a8); a linha de const EMITEM e identica nos dois. COMANDO QUE UM ATOR DISTINTO REEXECUTA: diff <(git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js \| grep -E "chave: \"gargalo-espera-recente\"") <(grep -E "chave: \"gargalo-espera-recente\"" research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js) sai com status 1 e mostra so o acrescimo de papel_alvo: "planejador",; o mesmo diff com a linha nova passada por sed para remover esse campo sai com status 0; e o diff das linhas de const EMITEM sai com status 0 (controle positivo: o diff acusa diferenca entre linhas distintas, status 1). T-072 esta concluida. LEITURA ALTERNATIVA: pela clausula "isto e" a divergencia e alheia ao objeto de T-072 (campo de roteamento adicionado por Z-043, fora das regioes que T-072 edita) e o criterio NAO teria disparado, que e a leitura registrada em OP-810 (encerrada); a OP-810 continua valida por motivo proprio e nao depende deste rotulo de arquivamento. O QUE FALTARIA SABER: qual das duas leituras o autor do criterio quis; nenhum artefato registra isso, e o fluxo nao espera. Nenhuma tarefa viva cita OP-408 (grep -l OP-408 em research/tarefas/*/tarefa.md e eventos: T-048, T-072, T-083, T-217, T-327, T-329, todas concluida); a saida cara (guarda de proveniencia com granularidade menor que o arquivo) nao vira tarefa por esta OP. | 0666d6741ad0 |
