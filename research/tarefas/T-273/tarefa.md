---
id: T-273
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-273
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: morre se, num teste automatizado da aresta nova, qualquer um destes quatro casos for ACEITO quando hoje o ramo reivindicada o recusa (ator diferente do que assinou contexto_pronto; ator que abriu/fechou o merito, devolveu ou bloqueou pelo rito; lease viva de outro dono; segunda chamada concorrente sobre a mesma tarefa), ou se, medida por medir_fluxo_t272.js sobre as 20 primeiras tarefas que passarem pela aresta, a contagem de transicoes contexto_pronto -> reivindicada por tarefa nao cair de 1 para 0 nessas tarefas, ou se reivindicada -> executando acima de 5 min continuar a aparecer nelas
criado_em: 2026-10-27T00:40:47.795Z
atualizado_em: 2026-10-27T22:02:19.016Z
---

# T-273 — Aresta contexto_pronto para executando no mesmo ator que montou, com a lease de execucao no mesmo ato

## Objetivo

em tarefas.js, aceitar a transicao contexto_pronto -> executando somente quando o ator e o signatario de contexto_pronto e nao e julgador da tarefa, adquirindo a lease de execucao (EXECUCAO_CLAIM_TTL_MS, 4 h) e imprimindo o token em linha propria; devolvida -> reivindicada e as demais arestas ficam como estao

## Instrucoes

Proposta pelo executor de T-272, confirmada por critico-T272-s1. Motivo declarado: RES-T-272 secao 4.B mediu 195 de 214 pares contexto_pronto -> reivindicada (depois de 25/ago) com a mesma linhagem, 169 deles em ate 300 s, e nenhum ator diferente depois de 26/ago porque o ramo reivindicada de exigirSeparacao o recusa; o passo nao carrega decisao. A lease de 5 min vencia antes do pre-registro (T-262#6 bloqueou; T-272 entrou em executando antes de pre-registrar, o inverso do que OP-937 pede). A guarda a migrar e a unica coisa que impede B de reabrir a separacao que PAPEIS.md secao 8 trocou por prova escrita. Mexe em ferramenta do fluxo (rito de tarefa, parecer e quorum nivel 2 de DEC-010 para o papel); nao mexe em AGENTS.md CRITERIO DE MORTE: morre se, num teste automatizado da aresta nova, qualquer um destes quatro casos for ACEITO quando hoje o ramo reivindicada o recusa (ator diferente do que assinou contexto_pronto; ator que abriu/fechou o merito, devolveu ou bloqueou pelo rito; lease viva de outro dono; segunda chamada concorrente sobre a mesma tarefa), ou se, medida por medir_fluxo_t272.js sobre as 20 primeiras tarefas que passarem pela aresta, a contagem de transicoes contexto_pronto -> reivindicada por tarefa nao cair de 1 para 0 nessas tarefas, ou se reivindicada -> executando acima de 5 min continuar a aparecer nelas NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
