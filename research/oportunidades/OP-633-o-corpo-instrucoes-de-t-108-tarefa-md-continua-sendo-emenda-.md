---
id: OP-633
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-108
papel_alvo: zelador
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-633 — o corpo ## Instrucoes de T-108/tarefa.md continua sendo emenda de tres fragmentos truncados no primeiro newline (83 B de 643 no campo porque, 87% perdido); o reparo de 2026-08-31 so restaurou objetivo e criterio_de_morte do front matter, e nada mede quantas outras tarefa.md do acervo tem o mesmo corte

## Oportunidade

O corpo `## Instrucoes` de `research/tarefas/T-108/tarefa.md` e uma emenda de tres fragmentos truncados no primeiro newline, e o reparo aplicado em 2026-08-31 (evento `000008`) cobriu apenas os campos `objetivo` e `criterio_de_morte` do **front matter**, deixando o corpo intacto no defeito.

## Por que vale

**Medido pelo executor de `T-108` nesta rodada**, por leitura das duas fontes congeladas no
bundle daquela tarefa (`bundle/tarefa.md` e
`bundle/arquivos/research/tarefas/T-086/outbox/propostas.md`,
`sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`, conferido pelo
`outbox/codigo/conferir-digests.js` da entrega):

| campo da proposta de origem | bytes na origem | bytes sobreviventes no corpo | perda |
|---|--:|--:|--:|
| `porque` | 643 | 83 | 560 B (87%) |
| `objetivo` | 223 | 76 | 147 B (66%) |
| `morte` | 355 | 80 | 275 B (77%) |

O corte e no primeiro newline, nao numa fronteira semantica. O que sobra do `porque`
(*"`T-086` mediu que o poder contra erro raro **e** demonstravel, e mediu isso em dois"*) fica
emendado ao criterio de morte tambem truncado e a linha de permissao, e o resultado le como um
paragrafo inteiro sem ser um.

**O ganho concreto:** o contrato vinculante e o front matter, e ele esta integro — mas o corpo
`## Instrucoes` e o que um agente le primeiro ao abrir a tarefa. Hoje ele apresenta como frase
inteira uma emenda de tres fragmentos, e quem ler sem abrir a proposta de origem perde a
justificativa inteira da tarefa (o argumento de que *"subconjunto de tamanho 1 nao e excluido
por um maximo de tamanho 2"*) e le no lugar dela uma frase que termina no meio.

**O que se perde ao nao fazer:** o defeito e de familia — mesmo gerador, mesmo corte no
primeiro newline — e **nada mede hoje quantas outras `research/tarefas/*/tarefa.md` tem o corpo
emendado do mesmo jeito**. A rodada de `T-108` mediu UMA, e so a dela, porque so as fontes dela
estavam no bundle. Fechar so esta deixa a familia sem denominador.

`OP-431` e `OP-452` estao ambas `encerrada` e **nenhuma das duas nomeia o corpo**: o achado
esta aberto e sem registro, e e por isso que precisa de rota propria.

## Custo estimado

Baixo para o caso unico (uma edicao de texto, com a origem congelada disponivel: o texto
integral esta transcrito no ANEXO A de `research/tarefas/T-108/bundle/instrucoes.md`).
Medio para a varredura da familia: exige, para cada `research/tarefas/*/tarefa.md`, localizar a
proposta de origem e comparar campo a campo. E script, nao julgamento.

## Critério de morte

A varredura roda sobre todas as `research/tarefas/*/tarefa.md` que tem proposta de origem
identificavel e **nao encontra nenhuma outra** cujo corpo `## Instrucoes` perca bytes contra os
campos da proposta de origem — nesse caso o defeito e de instancia unica, ja medido em `T-108`,
e nao ha familia a consertar.

## Busca de duplicata

Buscadas `OP-431` e `OP-452`, as duas oportunidades que mediram o contrato truncado de `T-108`.
As duas estao `encerrada` e ambas tratam dos campos do **front matter**; o reparo que elas
mandaram fazer foi aplicado e reconferido byte a byte na montagem de 2026-09-06 (fonte_sha256
`f4bfaccb...a48cca`, igual). Nenhuma das duas nomeia o corpo `## Instrucoes`. Nao ha duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica do defeito do corpo `## Instrucoes` truncado que o reparo de `OP-452` não cobriu. `OP-645` foi recusada como duplicata e traz a lista de suspeitas (`T-109`, `T-089`, `T-105`, `T-106`, `T-108`). Dessas, `T-089`, `T-105` e `T-106` estão `bloqueada` (`grep estado_operacional`): o `diretor` que as reescopar pode restaurar o corpo no mesmo ato, e a tarefa derivada daqui fica com a varredura do acervo.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) propostas de origem congeladas existem; (4) canônica; (5) conserto nomeado (varrer contra a proposta de origem e restaurar); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
