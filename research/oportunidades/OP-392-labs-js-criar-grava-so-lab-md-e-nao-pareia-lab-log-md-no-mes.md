---
id: OP-392
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-048 (RES-T-048 4.4 M3), reproduzido por agente-2 no parecer RC-T-048
papel_alvo: agente-cientifico
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-392 — labs.js criar grava so lab.md e nao pareia lab.log.md no mesmo ato, entao todo lab nascido da ferramenta ja nasce no estado que produz o encerramento-fantasma de OP-391

## Oportunidade

`labs.js criar` grava apenas `lab.md` (`labs.js:104`) e nao cria o `lab.log.md` pareado, e
`historico-de-arquivo.md` §1 exige `X.log.md` criado **no mesmo ato** que `X.md`.

## Por que vale

Medido em `T-048` §4.4 (M3) e confirmado por `agente-2` ao emitir `RC-T-048`:

```
node research/ferramentas/labs.js criar --nome "..." --objeto "..." --encerramento "..."
→ exit=0, e `ls` do diretorio devolve so lab.md
```

O bloco `M3` de `research/tarefas/T-048/outbox/codigo/labs-separacao.test.js` reproduz e esta
vermelho.

O que se perde ao nao fazer nao e so a lacuna de registro: somado a `OP-391` (a escrita nao e
atomica e falha do historico nao faz rollback), **todo lab nascido da ferramenta ja nasce no
estado que produz o encerramento-fantasma** — encerravel com falha declarada e zero rastro.
Os 18 labs do repositorio escapam so porque nasceram da migracao (`papel: arquiteto`, 36 das
51 entradas de historico), nao de `labs.js criar`.

## Custo estimado

Pequeno: `criar` ja monta o corpo de `lab.md`; falta chamar `createHistory` de
`research/ferramentas/historico.js` no mesmo ato, como `oportunidades.js criar` ja faz.

## Critério de morte

Rodar `labs.js criar` num diretorio limpo e listar o diretorio do lab: se `lab.log.md` nao
existir, a tarefa derivada falhou.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

Encerrada em 2026-08-25. `labs.js criar` passou a criar `lab.log.md` no mesmo ato; falha do
ledger remove o `lab.md` parcial. A regressao confere a existencia do par imediatamente apos
a criacao.
