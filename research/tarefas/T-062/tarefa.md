---
id: T-062
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-062
estado_operacional: contexto_pendente
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Rodar `grep -c perf_counter outbox/verificacao-kummer.py`: se devolver numero maior que 0, a frase dos 0,092 s ja tem lastro, o item 1 nao se faz e a tarefa registra que a medicao do integrador nao se reproduz. Falha formal distinta: se o digest de `val_p` nao bater com `c57ae019a81ab0326bf8`, isso e achado novo e devolve, nao se conserta por cima.
criado_em: 2026-08-18T11:29:35.344Z
atualizado_em: 2026-08-19T12:10:00.335Z
---

# T-062 — instrumentar (ou remover) a frase dos 0,092 s na outbox e digerir val_p em etapa_digests(), os dois consertos de RC-T-062

## Objetivo

A medicao central de T-062 — 60.903 pares conferidos, 0 divergencias — foi reproduzida, RC-T-062 e `menor` e nenhum parecer bloqueante existe contra a tarefa: o merito nao e o que trava. O que trava e um defeito formal medido pelo integrador no evento 000010 e nao consertado: `outbox/resultado.md:35` publica 0,092 s 'medido com time.perf_counter()', mas o script importa so hashlib, math, os, re e sys, e `grep -c perf_counter` devolve 0 — e `T-064/tarefa.md:24` ja deriva o custo dessa frase. Este reescopo devolve a tarefa a execucao com os dois consertos de RC-T-062 como objetivo.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-169 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-062.

OS DOIS CONSERTOS, da secao 'Menor conserto' de `research/revisoes/RC-T-062-o-acordo-de-60-903-pares-reproduz-e-sobrevive-ao-gate-de-tau.md`:

1. instrumentar o tempo de verdade em `outbox/verificacao-kummer.py` e republicar o numero medido, OU remover a frase dos 0,092 s de `outbox/resultado.md:35` — e, no mesmo passo, a clausula que dela derivou em `research/tarefas/T-064/tarefa.md:24`. Escolha uma das duas e diga qual, com o motivo;
2. digerir o proprio `val_p` contra `c57ae019a81ab0326bf8` dentro de `etapa_digests()`.

O QUE NAO FAZER: nao remedir os 60.903 pares, nao promover claim nenhum (C-093 inclusive permanece onde esta), nao reescrever a tese da entrega, nao alterar severidade ou estado de RC-T-062, e nao escrever em obsidian/. Se escolher instrumentar em vez de remover, RODE o script uma vez para obter o numero real: e a unica execucao autorizada por este reescopo.

CRITERIO DE ACEITACAO: a entrega diz qual das duas saidas do item 1 foi tomada e por que, mostra o texto antes e depois em `resultado.md` e em `T-064/tarefa.md`, e exibe o digest de `val_p` produzido pelo item 2.
