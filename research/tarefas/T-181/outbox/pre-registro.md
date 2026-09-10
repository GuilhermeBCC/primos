# T-181 — pre-registro (agente-2, dentro de montando_contexto, 2026-09-10T15:30Z)

Escrito ANTES de qualquer transicao de outra tarefa, julgamento de OP ou remocao de codigo.

## Base medida (passo 0), por agente-2

- `npm test` — 2026-09-10T15:21:47Z: tests 340, pass 338, fail 0, skipped 2.
- `node research/ferramentas/validar.js` — 2026-09-10T15:20:10Z: 1 erro (`C-020`, alheio) e 3 avisos de digest (`research/migracao/propriedade.md`, `OP-698`, `RC-T-159-r3`, alheios).
- `git status --ignored --porcelain` — 2026-09-10T15:20:12Z: 20 entradas `!!`.
- `git ls-files research/ferramentas/harness` — 10 arquivos.

## Predicoes (o que refuta a entrega)

1. `npm test` = tests 334, pass 332, fail 0, skipped 2 (base - 6, os 6 testes que chamam `motor.py`).
2. `validar.js` = o mesmo erro `C-020` e nenhum aviso novo alem dos 3 da base.
3. `git status --ignored --porcelain` = 18 entradas `!!`: somem exatamente `research/ferramentas/harness/__pycache__/` e `research/ferramentas/harness/versoes/v001-9d1da09bef44/src/__pycache__/`; `.rag/` fica.
4. Varredura literal por `ferramentas/harness` e `execucoes.js` restrita a raizes vivas (codigo, testes, projecoes, config) = zero hits COM controle positivo; varredura do repo inteiro = so arquivos de classe historica, nomeados um a um na entrega.

## Destino declarado antes de agir

- `T-134`, `T-135` (bloqueada) e `T-166` (criada) -> `cancelada`; o dry-run das tres passou em 2026-09-10T15:29Z.
- `T-138` (contexto_pendente): a unica rota, `contexto_pendente -> montando_contexto -> bloqueada -> cancelada`, e RECUSADA para agente-2 no primeiro degrau. Dry-run em 2026-09-10T15:29Z, verbatim: `[SEPARACAO_VIOLADA] agente-2 julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).` Fica em `contexto_pendente`, sem aresta nova em `tarefas.js`, com a recusa registrada verbatim numa OP aberta por esta tarefa.
- `T-127` e `T-137`: intocadas.
- Para cada OP, um julgamento com motivo proprio. Encerrar: `OP-528`, `OP-535`, `OP-539`, `OP-584`, `OP-585`, `OP-588`, `OP-655`, `OP-706`, `OP-707`. Sobrevive, com extensao: `OP-536`. Nao toca: `OP-527`, `OP-544`, `OP-557`, `OP-657` (o objeto delas nao e o harness). Lista vinda da varredura desta sessao e dos arquivos listados por `ls research/oportunidades`. Abrir: (a) a falta da aresta `contexto_pendente -> cancelada`, com a recusa acima; (b) o comentario e a exclusao mortos em `validar.js:461-465`.
