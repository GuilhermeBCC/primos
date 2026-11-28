---
id: OP-1021
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-309
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# OP-1021 — planejar.js --criar nao grava o vinculo OP->tarefa no evento tarefa.criada, entao a guarda de tarefa em curso de create --oportunidade nao ve a rota do planejador

## Oportunidade

`planejar.js --criar` cria a tarefa sem passar `oportunidade` ao evento `tarefa.criada`, de modo que a guarda `OPORTUNIDADE_JA_TEM_TAREFA` de `tarefas.js create --oportunidade` (T-309) nao enxerga nenhuma tarefa nascida pela rota do planejador.

## Por que vale

A guarda de tarefa em curso so cobre a rota nova; para as demais vale so a guarda de estado. Medido por T-309: `node research/tarefas/T-309/outbox/codigo/medir-vinculo.js <copia>` devolveu `com_campo_oportunidade_no_primeiro_evento: 0` em 309 tarefas varridas (`research/tarefas/T-309/outbox/tabelas/medir-vinculo.txt`). Convergir liga a guarda ao caminho mais usado.

## Custo estimado

Medido por T-309: trocar so a chamada nao basta; a sonda `sonda-planejar-via-create.js` reprovou 4 de 4 testes de `research/testes/planejar.test.js` (`OPORTUNIDADE_INEXISTENTE`), porque `planejar.marcarEmTarefa` resolve a OP por `op.caminho` e `createTask` pela pasta irma da raiz de tarefas. Exige decidir qual resolucao vale e reescrever as fixtures dos quatro testes Z-033/Z-038/Z-060. Uma tarefa.

## Critério de morte

Morre se `planejar.criar` ja gravar `oportunidade` no payload de `tarefa.criada` (medir por `grep -n "oportunidade" research/ferramentas/planejar.js` e por teste que le o primeiro evento). Falha se a convergencia quebrar teste existente de `node test/run.js`.

## Busca de duplicata

Busca em 2026-11-27 sobre `research/oportunidades/` e `research/zeladoria/` (arquivos `.md`, sem `.log.md`), GNU grep 3.0, `grep -r -l -i -E` (nunca `-i` com `-F`), padroes sobre o assunto desta OP; denominador: 1021 arquivos OP-*.md (as tres desta rodada incluidas) e 110 itens de zeladoria, 0 ilegiveis nao verificado alem do exit 0. Controle positivo: `grep -r -l -i -E "sem_desfecho"` reencontra 58 OPs (sem os .log.md). Padroes: `create --oportunidade`, `marcar-em-tarefa`, `planejar.js --criar` + vinculo/evento. Unico achado: `Z-109` (partes a e b, sobre `tarefas.js create`), que nao trata de `planejar.criar`. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
