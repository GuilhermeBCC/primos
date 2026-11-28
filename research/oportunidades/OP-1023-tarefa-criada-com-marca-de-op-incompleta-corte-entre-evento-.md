---
id: OP-1023
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-309
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1023 — tarefa criada com marca de OP incompleta (corte entre evento e escrita da OP) nao tem comando de reparo

## Oportunidade

Se o processo morrer (kill, queda de energia) entre o evento `tarefa.criada` e a escrita da OP, `tarefas.js create --oportunidade` deixa tarefa com vinculo no evento e OP ainda `aberta`/`aceita`; a unica saida e editar a OP a mao, porque nao existe comando de reparo.

## Por que vale

A guarda `OPORTUNIDADE_JA_TEM_TAREFA` torna o caso visivel (recusa o `create` seguinte e manda reparar a OP), mas nao o conserta. Sem comando, o reparo vira edicao manual sem rastro. Fonte: `research/tarefas/T-309/outbox/resultado.md` §3 item 1(c) e `RC-T-309` secao `O que nao caiu`.

## Custo estimado

Pequeno: subcomando que, dada a tarefa e a OP, aplica `marcarEmTarefa` (`research/ferramentas/marcar-em-tarefa.js`) com a mesma linha de historico. Duvida a decidir: quem tem papel para reparar e se o comando recusa quando a tarefa ja e terminal.

## Critério de morte

Morre se existir comando que deixa uma OP `aberta` com tarefa `tarefa.criada` vinculada em `em_tarefa` com rastro (medir por teste que simula o corte entre os dois atos).

## Busca de duplicata

Busca em 2026-11-27 sobre `research/oportunidades/` e `research/zeladoria/` (arquivos `.md`, sem `.log.md`), GNU grep 3.0, `grep -r -l -i -E` (nunca `-i` com `-F`), padroes sobre o assunto desta OP; denominador: 1021 arquivos OP-*.md (as tres desta rodada incluidas) e 110 itens de zeladoria, 0 ilegiveis nao verificado alem do exit 0. Controle positivo: `grep -r -l -i -E "sem_desfecho"` reencontra 58 OPs (sem os .log.md). Padroes: `comando de reparo`, `marca incompleta`, `corte entre`. Nenhum achado. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
