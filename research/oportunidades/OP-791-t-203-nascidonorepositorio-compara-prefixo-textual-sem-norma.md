---
id: OP-791
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-203 (parecer de merito de agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-12-10
---

# OP-791 — T-203: nascidoNoRepositorio compara prefixo textual sem normalizar; './research/...' e 'Research/...' congelam caminho de research/ sem linha em propriedade.md com origem repositorio (criterio de morte b)

## Oportunidade

A porta `nascidoNoRepositorio` da copia corrigida em `research/tarefas/T-203/outbox/codigo/montar-contexto.js` (linhas 355-363) decide 'fora de research/ e fora das raizes legadas' por comparacao textual da primeira componente (`requested.startsWith("research/")`, `RAIZES_LEGADAS.includes(raiz)`), e `validRelative` (linha 63-67) nao rejeita componente `.` nem normaliza caixa. Medido por `T203_VERSAO=depois T203_TMP=<scratchpad>/agente-2-T-203/fix node <scratchpad>/agente-2-T-203/ataque.js research/tarefas/T-203/outbox/codigo/montar-contexto-t203.test.js` (raiz sintetica, CLI real com a pre-carga da propria entrega): `./research/notas/fantasma.md`, `Research/notas/fantasma.md`, `./fontes-legadas/x.md`, `Fontes-Legadas/x.md` e `.GIT/config` saem com exit 0, 0 referencias nao resolvidas e o arquivo congelado com origem `repositorio`; a versao viva (`antes`) nao congela nenhum dos cinco. `research/./notas/fantasma.md` e recusado (CONTEXT_UNRESOLVED). O caso `./research/...` independe de sistema de arquivos; os de caixa dependem de FS insensivel a caixa (Windows, onde o projeto roda).

## Por que vale

E o ramo (b) do criterio de morte de T-203 (congelar caminho de research/ sem linha em propriedade.md) e a guarda que OP-609 manda preservar. A entrega afirma que (b) nao disparou; disparou por um caminho nao testado. Sem conserto, instalar a copia abre a porta que a tarefa prometia manter fechada.

## Custo estimado

Baixo: normalizar o pedido antes das portas (rejeitar componente `.` em `validRelative`, ou comparar sobre `path.posix.normalize`), e decidir raiz por comparacao sem caixa ou pelo caminho resolvido (`path.relative(projectRoot, fs.realpathSync(file))`); mais um caso de teste por disfarce.

## Critério de morte

Falha se, depois do conserto, algum dos seis pedidos do script de ataque acima congelar arquivo com origem `repositorio` que resolva dentro de `research/`, de uma raiz legada ou de `.git/`.

## Busca de duplicata

`grep -il "nascidoNoRepositorio|normaliz.*caminho|./research/" research/oportunidades/OP-*.md`: 10 arquivos, nenhum sobre a porta nova de T-203 pelos titulos (OP-094, OP-140, OP-197, OP-221, OP-269, OP-302, OP-338, OP-434, OP-578, OP-587); `nascidoNoRepositorio` so existe na outbox de T-203.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

**Não pode ser recusada sem efeito colateral**: é a causa do bloqueio de `T-203` (`grep -h '^oportunidade:' research/tarefas/T-203/eventos/000010*` -> `OP-791`). O conserto (normalizar o pedido antes das portas; decidir a raiz pelo caminho resolvido) é na cópia que está na outbox de `T-203`, então o caminho é **reescopo de `T-203` pelo `diretor`**, não tarefa nova — tarefa nova refaria `T-203` inteira. Medido pelo crítico com script de ataque (5 de 6 disfarces congelam com exit 0), conserto nomeado, critério de morte observável.

Seis perguntas: (1) vivo, medido; (2) morte observável; (3) script de ataque existe; (4) sem duplicata; (5) nomeado; (6) cabe na volta de `T-203`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
