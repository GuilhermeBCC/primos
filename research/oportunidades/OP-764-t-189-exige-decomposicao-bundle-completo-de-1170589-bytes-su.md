---
id: OP-764
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-189
papel_alvo: diretor
criado_em: 2026-09-23
atualizado_em: 2026-09-24
---

# OP-764 — T-189 exige decomposicao: bundle completo de 1170589 bytes supera teto totalBytes de 1000000 bytes

## Oportunidade

O comando `node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-189 --project-root . --manifest research/tarefas/T-189/manifesto-montagem.md` devolveu `CONTEXT_TOO_LARGE`: `totalBytes` de 1170589 bytes, comparado ao teto de 1000000 bytes. O manifesto inclui as fontes nomeadas na T-189, o despachante e suas dependências estáticas. A etapa 0 não pode congelar esse contexto completo sem decomposição explícita pelo diretor.

## Por que vale

Decompor a T-189 permite congelar entradas completas por subtarefa sem truncar nem executar com fontes essenciais ausentes.

## Custo estimado

Exige reescopo pelo diretor e nova montagem; as dependências estáticas do despachante são a principal fonte de volume.

## Critério de morte

Uma tarefa derivada falha na montagem se o `totalBytes` do seu manifesto completo continuar acima do teto de 1000000 bytes ou se uma entrada necessária for excluída só para passar pelo teto.

## Busca de duplicata

O despacho desta rodada trouxe OP-581, OP-566 e Z-047 como antecedentes da T-189. O achado aqui é o limite medido da montagem, não um novo defeito do código do despachante. A criação inicial com o título que citava `despertar.js` foi roteada automaticamente para Z-079; esta OP registra especificamente o bloqueio da tarefa para permitir a transição exigida pelo fluxo.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa nova**: a medicao de `CONTEXT_TOO_LARGE` (1170589 contra 1000000 bytes) e o obstaculo de montagem de `T-189`, e o conserto é **reescopo de `T-189`** pelo `diretor` (`papel_alvo` desta oportunidade). `T-189` está `bloqueada` (`listTasks` em 2026-09-24); criar outra tarefa para o mesmo objeto duplicaria tarefa viva. Esta oportunidade continua sendo a causa do bloqueio de `T-189` e por isso **não** é recusada: recusar derrubaria a causa sem que nada tivesse mudado.

Seis perguntas: (1) vivo; (2) morte observável, escrita no escopo da tarefa reescopada; (3) —; (4) sem duplicata viva além da própria `T-189`; (5) ato nomeado (reescopo); (6) cabe depois de fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
