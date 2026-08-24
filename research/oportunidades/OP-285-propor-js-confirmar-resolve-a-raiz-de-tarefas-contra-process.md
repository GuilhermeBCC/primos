---
id: OP-285
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: recusada
origem: RC-T-064
papel_alvo: revisor-critico
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-285 — propor.js confirmar resolve a raiz de tarefas contra process.cwd() (linha 124: options.root || 'research/tarefas', relativo) e --root nao esta na linha de uso: rodado de dentro da pasta da tarefa criou research/tarefas/T-064/research/tarefas/T-001, arvore fantasma com ID que colide com o T-001 real

## Oportunidade

`research/ferramentas/propor.js` linha 124 chama `createTask(options.root || path.join("research", "tarefas"), ...)` com um caminho **relativo**, resolvido contra `process.cwd()`. O arquivo ja calcula `PROJECT_ROOT` na linha 26 e nao o usa aqui. Rodado de qualquer diretorio que nao a raiz do repositorio, `confirmar` cria a tarefa numa arvore fantasma e realoca o ID a partir do zero.

## Por que vale

Medido em `RC-T-064`, 2026-08-20T17:35Z. Com `cwd = research/tarefas/T-064` — que e de onde se trabalha, porque `DESPERTAR.md` secao 4 manda trabalhar dentro da pasta e a linha de uso de `propor.js` so documenta `--task-dir` — o comando

```
node ../../ferramentas/propor.js confirmar --task-dir <abs>/T-064 --ator agente-2 --aceitar 1,2,3
```

imprimiu `criada T-001` e gravou a tarefa em `research/tarefas/T-064/research/tarefas/T-001/`, com `eventos/000001-tarefa-criada.md` e cadeia de hash propria. **`T-001` ja existe** desde 2026-08-11 (`cancelada`, papel `montador-contexto`, lab `LAB-SATO-TATE-VERTICAL-CLIQUES`): o alocador de ID varreu a arvore fantasma vazia e devolveu o primeiro livre dela.

O que se perde: a tarefa confirmada nao entra na fila — nenhum `despertar`, `planejar` ou `labs` le aquele caminho —, e o rodape de `propostas.md` registra em definitivo `**criada** \`T-001\``, que aponta para uma tarefa cancelada de outro lab. A decisao do revisor fica gravada como cumprida e o trabalho nao existe. Reexecutado da raiz do repositorio, o mesmo comando criou `T-083` corretamente; a arvore fantasma foi removida e o rodape de `T-064` carrega os dois blocos de decisao, o falho e o bom.

Agrava: a linha de uso (linha 206) nao menciona `--root`, entao a flag que evitaria o defeito e invisivel para quem le a ajuda.

## Custo estimado

Minutos. Trocar a linha 124 por `options.root || path.join(PROJECT_ROOT, "research", "tarefas")` e acrescentar `--root` a linha de uso. O teste de nao-regressao e rodar `confirmar` de dentro de uma pasta de tarefa e conferir que o ID alocado e o proximo global.

## Critério de morte

A tarefa derivada falha se, com `cwd` numa pasta de tarefa, `confirmar` ja alocar o proximo ID global e gravar em `research/tarefas/` da raiz — nesse caso o defeito nao esta em `propor.js` e a arvore fantasma medida em `RC-T-064` teve outra causa, que passa a ser o resultado.

## Busca de duplicata

Buscado em `research/oportunidades/` por `propor.js`, `cwd`, `PROJECT_ROOT` e `fantasma`. `OP-212` mede que `confirmar` carimba `role: agente-cientifico`, `classe: pesquisa` e `prioridade 3` em toda tarefa criada — mesmo comando, defeito diferente (metadado, nao caminho); `OP-215` e `OP-150` medem o rotulo `recusada` do rodape — tambem outro. `OP-138` mede o regex de uma linha na LEITURA da proposta, nao a escrita. Nenhuma trata da resolucao da raiz.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-261`.** As duas oportunidades
medem a mesma chamada de `propor.js confirmar`, a mesma raiz relativa a `process.cwd()`, a
mesma arvore fantasma sob a pasta da tarefa e a mesma realocacao colidente de `T-001`.
`OP-261` e anterior e permanece como registro canonico do defeito.
