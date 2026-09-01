---
id: Z-037
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-037 — retrospectiva.js:364 ainda ancora tarefa.md em path.resolve(root) pelo cwd enquanto listTasks ancora em PROJECT_ROOT

## O que esta errado

`research/ferramentas/retrospectiva.js:364` le `tarefa.md` por `path.resolve(root)` (ancora no cwd) na mesma funcao em que `listTasks(root)` passou a resolver root relativo contra `PROJECT_ROOT` (Z-034, `bee0468d`). Com cwd fora do projeto e `--root research/tarefas`, a lista de tarefas vem da raiz certa e a leitura de cada `tarefa.md` procura em outro lugar. Residuo apontado pela revisao adversarial de `bee0468d`.

## O menor conserto

Trocar `path.resolve(root)` por `path.resolve(PROJECT_ROOT, root)` (ou pela raiz absoluta que `listTasks` ja usa) nessa leitura; conferir com grep se ha outra ocorrencia de `path.resolve(root)` no arquivo. Verificacao: `npm test` verde e `node research/ferramentas/retrospectiva.js` rodando de outro cwd com `--root research/tarefas` produz a mesma contagem de tarefas que rodando da raiz.
