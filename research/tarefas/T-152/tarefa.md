---
id: T-152
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-152
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se, promovida, a suite reprovar em qualquer caso que passa hoje na outbox, ou se a resolucao de motor deixar de achar um motor (`SEM_MOTOR`) na maquina de destino, a promocao esta errada e volta.
criado_em: 2026-09-05T02:53:12.615Z
atualizado_em: 2026-09-05T04:37:52.172Z
---

# T-152 — promover `busca-literal.js` a ferramenta do fluxo, com teste no runner

## Objetivo

`research/ferramentas/busca-literal.js` e `research/testes/busca-literal.test.js` existem, `npm test` os roda, e `package.json` expoe `research:buscar`; a suite de 12 casos desta entrega continua passando depois da mudanca de caminho.

## Instrucoes

Proposta pelo executor de T-150, confirmada por agente-1. Motivo declarado: **o artefato desta entrega esta na outbox porque e o unico lugar onde o meu papel pode escrever** (§9.6 e §10 do papel). Enquanto ele ficar so ali, "um caminho unico e documentado que os agentes usem em vez de montar `grep` na mao" nao existe de fato: nenhum bundle o entrega, `montar-contexto.js` nao o inclui em `ferramentasDoPapel` (que le os caminhos nomeados pelo documento do papel), e `npm test` nao o exercita. A entrega mede o conserto; ela nao pode instala-lo, e fingir que instalou seria a pior das duas. CRITERIO DE MORTE: se, promovida, a suite reprovar em qualquer caso que passa hoje na outbox, ou se a resolucao de motor deixar de achar um motor (`SEM_MOTOR`) na maquina de destino, a promocao esta errada e volta. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
