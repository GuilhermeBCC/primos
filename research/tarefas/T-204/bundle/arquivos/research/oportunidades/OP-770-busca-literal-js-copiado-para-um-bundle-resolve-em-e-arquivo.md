---
id: OP-770
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: em_tarefa
origem: T-188 (proposta do executor agente-3, confirmada por agente-2 em 2026-09-24)
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# OP-770 — busca-literal.js copiado para um bundle resolve --em e --arquivo contra a raiz da copia, nao contra o cwd, e sai com CORPUS_VAZIO sem dizer qual raiz usou

## Oportunidade

A copia de `research/ferramentas/busca-literal.js` congelada num bundle (`bundle/arquivos/research/ferramentas/`) resolve `--arquivo`/`--em` contra a raiz da copia (`bundle/arquivos/`), nao contra o cwd, e quando o caminho nao casa sai com `[BUSCA_LITERAL:CORPUS_VAZIO]` e exit 2 sem nomear a raiz usada.

## Por que vale

Reproduzido por agente-2 em 2026-09-24, da raiz do repositorio: `node research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js buscar --termo v001-9d1da09bef44 --arquivo research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md` sai com `CORPUS_VAZIO` e exit 2 (arquivo existe). Com cwd em `research/tarefas/T-188/bundle/arquivos` e `--arquivo research/evidencias/brain/C-074/evidencia.md`, a mesma copia responde com JSON e exit 0; a ferramenta viva (`research/ferramentas/busca-literal.js`) com o caminho completo tambem responde exit 0. A recusa evitou zero falso, mas o executor gasta tentativas descobrindo a raiz; o risco de nao fazer e o executor abandonar a ferramenta e voltar ao grep cru (OP-598).

## Custo estimado

Baixo: nomear na mensagem de `CORPUS_VAZIO` a raiz contra a qual os caminhos foram resolvidos, ou resolver contra o cwd.

## Critério de morte

Se, apos o conserto, o mesmo comando da raiz do repositorio contra a copia do bundle ainda sair com `CORPUS_VAZIO` sem nomear a raiz usada, a tarefa falha.

## Busca de duplicata

`ls research/oportunidades | grep -i busca-literal` achou so OP-607 (auditar-grep responde seguro=true), outro defeito. `grep -rl CORPUS_VAZIO research/oportunidades` nao achou nada antes desta.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-204`.

Seis perguntas: (1) vivo — a mensagem da linha 508 de `busca-literal.js` lista os caminhos pedidos e não a raiz (`grep -a -n CORPUS_VAZIO`, 2026-09-24); (2) morte observável; (3) código existe; (4) sem duplicata (`OP-607` é outro defeito); (5) conserto nomeado; (6) cabe. Classe 2.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
