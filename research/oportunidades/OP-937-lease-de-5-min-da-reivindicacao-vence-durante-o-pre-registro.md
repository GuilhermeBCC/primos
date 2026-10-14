---
id: OP-937
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-258
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-937 — Lease de 5 min da reivindicacao vence durante o pre-registro e a transicao para executando falha com CLAIM_LEASE_REQUIRED (mesma mensagem para token errado)

## Oportunidade

Defeito: a reivindicacao cria lease de 5 min; o protocolo manda congelar pre-registro e escrever o driver ANTES de entrar em `executando`, e a transicao `reivindicada -> executando` com a lease vencida falha com `CLAIM_LEASE_REQUIRED`, a mesma mensagem do token errado. Em T-258 o executor so percebeu depois da corrida: pre-registro (12:53Z) e corrida (13:11Z) ocorreram com a tarefa em `reivindicada`, e `executando` foi registrado as 16:44Z (evento 000006), com a lease readquirida por `lease.js acquire`, aresta que `ciclo-tarefa.md` nao descreve.

## Por que vale

Executor que gasta mais de 5 min no pre-registro fica preso em `reivindicada` ou entra tarde, com a ordem real invertida no registro de eventos; o pre-registro so se prova anterior a corrida por evidencia fora da maquina (sha256 + commit `1add020a`, achado por `critico-T258-s1` em RC-T-258). Fonte: `research/tarefas/T-258/outbox/propostas.md`, eventos 000005 e 000006 de T-258. Integrador-T258-s1 conferiu, listando `research/tarefas/T-258/eventos/`, que a cadeia 000005 -> 000006 tem so o ator cientifico-T258-s1.

## Custo estimado

Baixo se a decisao for documentar a aresta (`lease.js acquire` sobre lease vencida) e/ou distinguir a mensagem de erro de lease vencida da de token errado em `tarefas.js`; alteracao de ferramenta e de norma exige o rito proprio, nao e feita aqui.

## Critério de morte

Morre se `tarefas.js transition --status executando` sobre lease vencida ja devolve codigo distinto de `CLAIM_LEASE_REQUIRED` do de token errado, ou se `ciclo-tarefa.md` ja documenta a readquisicao: nao medido pelo integrador.

## Busca de duplicata

`grep -l -E "lease" research/oportunidades/OP-*.md` (integrador-T258-s1, GNU grep do Git Bash, sem `-i -F`): candidatas OP-935 (T-262: reivindicada com lease de 5 min expirada sem aresta de readquirir, executor sem token travado), OP-704, OP-747, OP-785, OP-790. OP-935 e do mesmo ramo mas descreve o executor TRAVADO sem aresta de readquirir; OP-937 descreve a mensagem indistinta e a entrada tardia com a ordem invertida, depois de readquirir por `lease.js acquire` (aresta que existiu e funcionou). Sobreposicao parcial, nao duplicata; o planejador pode funde-las. Corpo de OP-704/747/785/790 nao lido por mim.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
