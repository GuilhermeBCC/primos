---
id: OP-859
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-193 (ressalva de rito de RC-T-193 A2, julgada por agente-2 como revisor-integrador)
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-859 — reescopo de T-193 pelo evento 000005 (agente-1) nao alcanca tarefa.md vivo: grep -c 'sem gravar copia' devolve 1 em tarefa.md e em bundle/tarefa.md e o paragrafo ESCOPO VIGENTE so existe em bundle/instrucoes.md, prova-contexto.md e manifesto-montagem.md; lendo o papel do diretor, nenhum passo manda gravar reescopo em tarefa.md, e quem le a tarefa viva le a instrucao que o reescopo revogou

## Oportunidade

Depois de um reescopo por `--reason` de transicao (aqui o evento `000005` de `T-193`, do diretor `agente-1`), `tarefa.md` vivo continua com a instrucao revogada: `grep -c 'sem gravar copia' research/tarefas/T-193/tarefa.md` -> 1, e `grep -l 'ESCOPO VIGENTE'` na pasta acha so `bundle/instrucoes.md`, `bundle/prova-contexto.md` e `manifesto-montagem.md` (nao `tarefa.md`). A conciliacao existe, mas so no bundle e no ledger; quem le a tarefa viva le a instrucao antiga.

Leitura, nao medicao exaustiva: `grep -nE 'reescop' research/governanca/papeis/diretor.md` devolveu 0 linhas (GNU grep do Git Bash; controle positivo `grep -nE 'escopo'` no mesmo arquivo -> 2 linhas), entao, lendo o papel do diretor, nao ha passo que mande atualizar `tarefa.md` ao reescopar. Nao conferi se `tarefas.js` tem subcomando para isso.

## Por que vale

Em `T-193` o executor nao foi enganado (montou o bundle com o paragrafo ESCOPO VIGENTE), mas o critico (`RC-T-193` A2) e o integrador tiveram de conciliar `tarefa.md` com o evento a mao. Uma releitura futura de `tarefa.md` sozinho poderia acusar a copia em `outbox/artefatos-recuperados/` como violacao, ou um proximo montador poderia congelar a instrucao antiga sem o paragrafo de conciliacao.

## Custo estimado

Pequeno: decidir se reescopo grava um bloco datado em `tarefa.md` (por ferramenta, com historico) ou se o papel do diretor manda o montador sempre conciliar. Fica caro so se `tarefa.md` for tratado como imutavel por pino (`tarefa_sha256` da prova de contexto).

## Critério de morte

A rota derivada falha se, depois dela, um reescopo novo por `--reason` deixar `tarefa.md` vivo com instrucao contraria ao reescopo sem marca nenhuma que aponte o evento (medivel por `grep` do texto revogado e do id do evento em `tarefa.md`).

## Busca de duplicata

`grep -lE 'reescop'` em `research/oportunidades/OP-*.md` (123 nao-log) filtrado por `tarefa.md` e por frases de instrucao antiga: candidatos `OP-157` (encerrada; pino de hash da tarefa, outro defeito) e `OP-408` (aceita; congelamento de fonte compartilhado, outro defeito). Nenhuma trata reescopo que nao alcanca `tarefa.md`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
