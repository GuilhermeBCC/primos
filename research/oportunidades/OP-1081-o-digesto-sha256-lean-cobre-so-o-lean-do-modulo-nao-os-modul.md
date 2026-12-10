---
id: OP-1081
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-326 proposta 1 confirmada por sub-arq-c (RC-T-326)
criado_em: 2026-12-09
atualizado_em: 2026-12-09
---

# OP-1081 — o digesto sha256_lean cobre so o .lean do modulo, nao os modulos Primos.* que ele importa

## Oportunidade

**Enunciado falseável:** `lean/scripts/lean.js` grava `sha256_lean` só do arquivo que `arquivoDoModulo(modulo)` compila, e `validar.js` (T-326) confere só esse arquivo; uma mudança em outro módulo `Primos.*` que o teorema importe altera o que ele prova sem mudar o digesto do dossiê. Hoje o limite é latente: `grep -n "^import" lean/Primos/Piloto.lean lean/Primos/Paley/C3.lean` devolve só `import Mathlib` nos dois (2 arquivos, 2 linhas; motor `grep` do Git Bash; relato de RC-T-326 e de `outbox/propostas.md` de T-326, reconferido pelo integrador na instalação). Falsifica-se se `lean.js` já gravar o fecho de imports `Primos.*` com um digesto por módulo e `validar.js` o conferir.

## Por que vale

No dia em que um claim importar `Primos.Claims.X` de outro módulo do projeto, o dossiê continuaria `ok` com o digesto antigo mesmo com o módulo importado trocado: a conferência da condição 1 deixaria de cobrir parte da fonte. Custo de não fazer: erro silencioso, do tipo que a barra existe para impedir. Origem: proposta 1 de `research/tarefas/T-326/outbox/propostas.md`, confirmada por `sub-arq-c` em `RC-T-326`.

## Custo estimado

Uma tarefa de ferramenta de nível 3 do mesmo tamanho de T-326: `lean.js` grava também o fecho de imports `Primos.*` (módulo e `sha256_lean` de cada um) e `validar.js` confere cada um. O custo dominante é o quórum de 3 linhagens (`FLUXO.md` §14), não o código.

## Critério de morte

A tarefa derivada falha se: (1) um dossiê cujo teorema importa um módulo `Primos.*` alterado depois do digesto desse módulo for aceito pela conferência; (2) `validar.js` passar a invocar `lake`, `lean` ou processo filho; (3) `node research/ferramentas/validar.js` na árvore real ganhar erro novo. A oportunidade morre se nenhum claim vier a importar módulo `Primos.*` (então o limite continua só latente e a declaração em `lean/README.md` basta).

## Busca de duplicata

Nenhuma outra OP nem tarefa trata do tema nesta data (o único trecho fora desta OP e de T-326 que contém "fecho de imports" é `research/tarefas/T-053/`, bundle de outro assunto): o limite foi declarado em `research/tarefas/T-326/outbox/resultado.md` §6(d) e é o objeto desta OP; `OP-1074` (ligação da prova formal ao dossiê) é a tarefa que o expôs, não a cobre. Comando de reconferência na criação do corpo: `git grep -n -E "OP-1081|fecho de imports" -- research/oportunidades research/tarefas` (corpo preenchido por `sub-arq-i`, `revisor-integrador`, porque a entrada 2 do histórico declara o corpo preenchido e o arquivo estava com o molde vazio).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
