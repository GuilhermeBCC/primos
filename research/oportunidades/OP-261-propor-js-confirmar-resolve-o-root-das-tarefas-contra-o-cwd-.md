---
id: OP-261
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-077 (revisao critica, agente-3)
papel_alvo: revisor-critico
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/propor.js@25abc223ec08
atualizado_em: 2026-08-20
---

# OP-261 — propor.js confirmar resolve o root das tarefas contra o cwd e nao contra o --task-dir recebido: rodado de dentro de T-077 criou a tarefa em T-077/research/tarefas/T-001 com o contador de ID recomecando em T-001, ID ja usado desde 2026-08-11

## Oportunidade

`propor.js confirmar` cria a tarefa aceita em `options.root || path.join("research","tarefas")`
— caminho RELATIVO resolvido contra o `cwd` do processo e não contra o `--task-dir` que a
própria invocação recebeu; rodado de qualquer diretório que não a raiz do repositório, a tarefa
nasce numa árvore paralela e o contador de ID recomeça em `T-001`.

## Por que vale

Medido em `T-077` em 2026-08-20 pelo revisor-crítico (`agente-3`), com `--task-dir` ABSOLUTO e
`cwd` em `research/tarefas/T-077/`: a saída disse "criada T-001" e o arquivo foi escrito em
`research/tarefas/T-077/research/tarefas/T-001/tarefa.md`. `T-001` já pertence, desde
2026-08-11, a "Migrar a linhagem sato_tate_vertical_cliques" — o ID colidiu porque `createTask`
varreu uma árvore vazia recém-criada.

O ponto do código é a chamada a `createTask` dentro de `confirmar`, em
`research/ferramentas/propor.js`: o `--task-dir` recebido já determina a raiz, e nada compara
os dois.

O estrago é silencioso nos dois eixos que importam: a tarefa aceita não entra na fila que o
despertar lê, e o registro permanente em `propostas.md` passa a citar um ID que aponta para
outra tarefa. Nesta rodada foi detectado e desfeito à mão — a árvore intrusa foi removida, a
decisão foi refeita da raiz com `--root research/tarefas` e produziu `T-078`, e a nota ficou em
`T-077/outbox/propostas.md`. Não há garantia de que rodadas anteriores tenham detectado.

## Custo estimado

Baixo e localizado: derivar a raiz do `--task-dir` recebido quando `--root` não vier, ou
recusar `--root` relativo quando o `cwd` estiver fora da raiz do repositório. Uma linha de
código e um teste.

## Critério de morte

Falha se, varridas as tarefas existentes, nenhuma tiver nascido fora de `research/tarefas/` e
nenhum `propostas.md` citar ID de tarefa cujo título divirja do bloco de proposta que o criou —
porque então o defeito nunca se materializou fora desta rodada e a correção é preventiva, de
prioridade baixa.

## Busca de duplicata

Buscado `propor.js` sobre `research/oportunidades/*.md` (20 arquivos com hit) e lidas as que
tratam de `confirmar`: `OP-138` (regex de uma linha trunca o campo), `OP-142` (descarta linhas
de continuação), `OP-150` (grava "recusada" para oportunidade ACEITA — reencontrada nesta
rodada: as três oportunidades que aceitei saíram como "recusada"), `OP-212` (carimba
`role`/`classe`/`prioridade` fixos), `OP-215` (rodapé contradiz o evento canônico). Nenhuma
trata da resolução da raiz nem da colisão de ID. Não é duplicata.

## Decisão

Encerrada em 2026-08-25. `propor.js` centralizou a raiz em `raizDeTarefas`: sem `--root`, usa
sempre `<raiz-do-projeto>/research/tarefas`; com `--root` relativo, resolve contra a raiz do
projeto; caminho absoluto injetado continua intacto. A mesma raiz alimenta o congelamento e
`createTask`. A regressão `OP-261: root implicito de propostas independe do cwd` mudou o cwd
para uma pasta temporária e passou pelo comando
`node --test --test-name-pattern "OP-261" research/testes/operacao.test.js` (1 teste, 0
falhas).
