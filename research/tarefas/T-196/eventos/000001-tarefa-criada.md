---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-23T19:15:42.033Z
atualizado_em: 2026-09-23T19:15:42.033Z
id: 347e8244-f305-4d62-a6e7-2ae04d68ffa2
evento_id: 347e8244-f305-4d62-a6e7-2ae04d68ffa2
tarefa_id: T-196
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-23T19:15:42.033Z
hash_anterior: null
hash: bfce61fe543099d5f92cf04739deb60861ccf38560c71e00679a3873ef90ea45
titulo: fechar as duas rotas que dispensam o quorum de nivel 3 em tarefas.js (OP-701)
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se, medido por comando com saida colada e hora em UTC: (1) no passo 0, contra tarefas.js SEM a mudanca, os dois testes novos nao reproduzirem as duas rotas (A: edicao real em arquivo de ARQUIVOS_ANCORADOS com mtime rebobinado por fs.utimesSync fecha em concluida com uma linhagem e exit 0; B: edicao de nivel 3 na rodada 1, devolucao, reexecucao sem retocar, fecha em concluida com uma linhagem e exit 0); (2) com a mudanca, qualquer das duas rotas ainda fechar com uma linhagem; (3) tarefa que nao toca arquivo ancorado passar a ser cobrada; (4) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (5) validar.js acusar erro que nao esta na base do passo 0; (6) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto das duas linhas ancoradas de tarefas.js (o require de ./catraca-normativa.js e a chamada exigirQuorumNivel3 em transitionTask); (7) o comentario de tarefas.js continuar afirmando que o sinal nao erra para o lado de dispensar sem as duas rotas fechadas; (8) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador
objetivo_sha256: 609cd37880d67d8e4217f588549aadf5f9f902cc4cf0181ecaf064caf2ae66bf
instrucoes_sha256: 92ebaefca7af41c3a9f52152abcb2182c8edcfcd7d9180b48fc36392c164b33b
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
