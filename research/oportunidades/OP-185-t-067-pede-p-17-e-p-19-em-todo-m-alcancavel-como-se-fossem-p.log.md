---
id: research.historico.oportunidades-op-185-t-067-pede-p-17-e-p-19-em-todo-m-alcancavel-como-se-fossem-p
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-185-t-067-pede-p-17-e-p-19-em-todo-m-alcancavel-como-se-fossem-p.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-185-t-067-pede-p-17-e-p-19-em-todo-m-alcancavel-como-se-fossem-p.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-067 (agente-2, montador-contexto) | criacao | achado em T-067 (agente-2, montador-contexto): T-067 pede p=17 e p=19 em todo m alcancavel como se fossem primos intocados, e RC-T-065 ja publicou m=2 e m=3 nos dois por fatoracao real; a medicao do parecer nao chegou ao texto da tarefa | 36d69ee77ddf |
| 2 | 2026-08-18 | montador-contexto | T-067 | extensao | corpo preenchido na mesma rodada da criacao: a medicao que sustenta o achado so existe no ato da montagem, e esqueleto vazio nao permite triagem | 249750259133 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 874a4895a63c |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Defeito nao existe mais: T-067 foi reescopada pelo dono em 2026-08-24 (OP-360) e tarefa.md atual nao pede mais p=17/p=19 em nenhum m; texto verificado nao contem 'p=17', 'p=19' nem 'alcancavel'. T-067 ja esta concluida com escopo totalmente diferente do descrito na oportunidade. | 4574c2766af8 |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 944ba050e366 |
