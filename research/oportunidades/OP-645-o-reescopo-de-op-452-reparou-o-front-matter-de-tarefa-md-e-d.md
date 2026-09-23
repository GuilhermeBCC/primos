---
id: OP-645
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-109
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-645 — o reescopo de OP-452 reparou o front matter de tarefa.md e deixou o corpo ## Instrucoes truncado (356 B, tres fragmentos, costura no offset 248), em T-109 e possivelmente em T-089, T-105, T-106 e T-108

## Oportunidade

O reparo de `OP-452` restaurou `objetivo` e `criterio_de_morte` do **front matter** de
`tarefa.md` e nao tocou o corpo `## Instrucoes`, que continua sendo a concatenacao de tres
fragmentos truncados pelo parser anterior a `88c1e76`.

## Por que vale

Medido pelo executor de `T-109` sobre a copia congelada
`research/tarefas/T-109/bundle/tarefa.md`:

```
python -c "t=open('bundle/tarefa.md',encoding='utf-8').read(); b=t.split('## Instrucoes',1)[1].strip(); print(len(b.encode('utf-8')), b.find('discordar do NAO promover'))"
```

devolve `356` e `248`. O corpo inteiro tem 356 B; a costura esta no offset 248, onde a
oracao do criterio de morte ("...tambem discordar do") emenda direto no boilerplate
("NAO promover claim e nao escrever em legacy/"). O primeiro fragmento morre em
"`E10` sobe em", que nao enuncia o que `E10` faz. Conferido de forma independente pelo
revisor na leitura de `research/tarefas/T-109/tarefa.md` nesta rodada.

O ganho e o campo voltar a dizer o que a proposta dizia. O que se perde ao nao fazer e
maior do que parece: **o texto residual NAO parece truncado** — os cortes caem em
fronteira de palavra e o boilerplate final da aparencia de fechamento, entao ele le como
frase gramatical. Na montagem de `T-109` foi preciso escrever em `instrucoes.md` a frase
"o corpo `## Instrucoes` de `tarefa.md` NAO foi reparado e nao deve ser lido como tal"
para que o executor nao o obedecesse; a proxima montagem que nao tiver essa nota vai
trata-lo como instrucao.

`OP-452` nomeia `T-089`, `T-105`, `T-106` e `T-108` como portadoras do mesmo residuo no
front matter. Se o reparo delas foi do mesmo formato, o corpo dessas quatro tambem
continua truncado.

## Custo estimado

Baixo. Uma leitura do campo contra a proposta congelada da tarefa de origem, por tarefa —
cinco leituras no total. O reparo em si e uma reescrita de campo, do mesmo formato do que
`OP-452` ja fez no front matter (evento `000009` de `T-109`, `fonte_sha256:
f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`).

## Critério de morte

Falha se, lido contra a proposta congelada de origem, o corpo `## Instrucoes` de `T-109`
ja corresponder ao texto original — isto e, se os 356 B forem o texto integral e nao
houver truncamento a reparar. Nesse caso a medicao do offset 248 e artefato de leitura e
as outras quatro nao precisam ser conferidas.

## Busca de duplicata

Buscado por `OP-452` (a origem do reparo do front matter), que existe e cobre **apenas** o
front matter. Nenhuma oportunidade aberta encontrada sobre o corpo `## Instrucoes`.
Encaminhada por `propor.js confirmar --task-dir research/tarefas/T-109 --ator agente-3
--aceitar 1,2,3`; proposta 1 de `RES-T-109`.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-633`.** Mesmo defeito, mesma causa: o reparo de `OP-452` restaurou o front matter e deixou o corpo `## Instrucoes` truncado pelo parser anterior a `88c1e76`. `OP-633` é anterior e já pede a varredura do acervo. A lista de suspeitas desta (`T-109`, `T-089`, `T-105`, `T-106`, `T-108`) e o offset 248 medido em `T-109` foram citados na decisão de `OP-633`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
