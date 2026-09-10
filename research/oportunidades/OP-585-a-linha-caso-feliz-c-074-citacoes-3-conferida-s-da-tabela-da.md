---
id: OP-585
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: RC-T-135 achado 3, reconferido por agente-1 em 2026-09-03 ao fechar o parecer
criado_em: 2026-09-03
atualizado_em: 2026-09-10
---

# OP-585 — a linha 'caso feliz (C-074) citacoes 3 conferida(s)' da tabela da §2 de T-135 nao tem artefato regeneravel: nenhum caso.json de C-074 existe no repositorio

## Oportunidade

A quarta linha da tabela da §2 de `research/tarefas/T-135/outbox/resultado.md` — *"caso feliz
(`C-074`) · `plan_found` · `citacoes 3 conferida(s)` · 0"* — e apresentada como corrida real e nao
tem artefato regeneravel em lugar nenhum; anexar o `caso.json` (ou trocar a linha por um caso
sintetico) fecha o defeito.

## Por que vale

E a mesma forma que `RC-T-134` achado 1 chamou de **bloqueante** uma tarefa antes (*"nenhuma das
duas corridas tem artefato regeneravel"*), e a outbox de `T-135` a repete: dois arquivos,
`propostas.md` e `resultado.md`, nenhum caso. Sem o artefato, a unica linha da tabela que ninguem
consegue reproduzir e justamente a do caso feliz — a que demonstra a capacidade positiva.

Reconferido em 2026-09-03, e continua ausente:

```
ls research/tarefas/T-135/outbox/        # propostas.md  resultado.md
find . -name "c074-caso.json"            # nada
```

O teste committado em `research/testes/operacao.test.js` exercita um caso feliz de **1** citacao,
nao de 3. Por isso `RC-T-135` classificou como `maior` e nao `bloqueante`: a capacidade esta
independentemente demonstrada, o que fica sem lastro e a afirmacao especifica sobre `C-074`.

## Custo estimado

Baixo. A outbox ja permite `tabelas/*.json`: anexar `outbox/tabelas/caso-C-074.json` com o comando
e a saida, ou substituir a linha por um caso feliz sintetico igual ao do teste.

## Criterio de morte

Existe no repositorio um artefato que, rodado pelo comando escrito ao lado dele, reproduz a linha
da tabela — ou a linha deixou de afirmar uma corrida que ninguem pode repetir.

## Busca de duplicata

`node research/ferramentas/oportunidades.js listar --estado aberta` em 2026-09-03: 8 abertas,
nenhuma sobre a tabela da §2 de `T-135` nem sobre `C-074`. `OP-583` cobre `T-134`, tarefa
distinta; `OP-584` cobre a §7 da mesma entrega, defeito materialmente distinto (prosa falsa
sobre comportamento, contra corrida sem artefato).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
