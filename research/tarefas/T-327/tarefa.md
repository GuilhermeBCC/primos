---
id: T-327
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-327
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se, reexecutado na copia sem a mudanca (git stash NAO: use copia em diretorio temporario), o teste novo de arquivada passar igual (teste que nao reprova sem o conserto); ou se, com a mudanca, `oportunidades.js arquivar` aceitar OP em estado diferente de `aceita`, aceitar sem --papel planejador, ou aceitar motivo com menos de 20 caracteres; ou se OP `arquivada` ainda valer como causa viva de bloqueio no despertar; ou se `node research/ferramentas/validar.js` ou `npm test` ficarem vermelhos por causa da mudanca.
criado_em: 2026-12-10T00:06:02.441Z
atualizado_em: 2026-12-10T00:44:47.858Z
---

# T-327 — estado arquivada para oportunidade aceita obsoleta (aceita -> arquivada)

## Objetivo

Acrescentar o estado `arquivada` ao ciclo de vida da oportunidade: aresta `aceita -> arquivada` pelo `planejador`, por `node research/ferramentas/oportunidades.js arquivar --id OP-NNN --motivo "<o que mudou, com o comando que prova>" --papel planejador`, tratado como terminal (nunca causa viva de bloqueio) em todo ponto onde `recusada` ja e, e aceito pelo validador. Semantica: `arquivada` = o alvo ou a premissa da OP deixou de existir ou foi superada, nada a resolveu e ninguem a recusou; difere de `recusada` (decisao do planejador sobre OP aberta, nao trabalhada), de `encerrada` (artefato que resolveu) e de `sem_desfecho` (tarefa a caminho morreu). Ordem do dono, 2026-12-09: "crie um estado arquivado e passe as obsoletas para la".

## Instrucoes

Origem: OP-827 (vao: nao ha aresta para OP `aceita` obsoleta; `oportunidades.js` ~l.609 declara `aceita -> recusada` sem decisao) mais a ordem do dono. Ler: AGENTS.md §2.4 e §2.10, research/governanca/FLUXO.md §7 e §14, research/governanca/papeis/agente-cientifico.md. ESCOPO, so estes arquivos: (1) research/ferramentas/oportunidades.js: acrescentar `arquivada` a STATES, comando `arquivar` (so de `aceita`; exige --papel planejador, --id e --motivo com no minimo 20 caracteres; grava estado, `atualizado_em`, secao `## Decisao` preenchida e entrada de historico no mesmo ato, como `aceitar` faz), secao `Arquivadas` na fila e `listar --estado arquivada`; (2) research/ferramentas/validar.js: acrescentar `arquivada` a OPPORTUNITY_STATES e exigir motivo escrito em `## Decisao` (como `recusada`); (3) research/ferramentas/despertar.js ESTADOS_DE_BLOQUEIO_CAIDO e research/ferramentas/retrospectiva.js (as tres listas que hoje tratam `encerrada` e `recusada` como terminais): acrescentar `arquivada`; revisar por grep todo outro ponto que enumere os estados de OP em research/ferramentas e research/testes e justificar no resultado cada um que NAO mudou; (4) research/schemas/oportunidade.schema.md e research/governanca/FLUXO.md §7 (lista de estados, tabela de atos, e a frase da causa caida em §3): descrever `arquivada`; (5) research/governanca/DECISOES.md: DEC-016 com a ordem do dono verbatim e o que decide; (6) testes novos em research/testes que reprovem SEM o conserto: aresta `aceita -> arquivada` aceita e gravando `## Decisao` e historico; recusa de `aberta`, `em_tarefa`, `sem_desfecho`, `encerrada` e `recusada -> arquivada`; recusa sem --papel planejador ou com motivo curto; OP `arquivada` nao conta como causa viva de bloqueio no despertar; validar.js aceita `arquivada` com Decisao e reprova sem ela. NAO FACA: nao arquive nenhuma OP real (etapa posterior, em tarefa propria do planejador); nao edite AGENTS.md, catraca-normativa.js nem sua tabela de digestos (se a catraca reprovar, relate); nao crie aresta `arquivada -> *` (e terminal); nao edite `.md` de OP existente; nao toque em research/tarefas/T-325. Cada edicao de arquivo com cabecalho segue a regra de historico (.log.md com o porque).
