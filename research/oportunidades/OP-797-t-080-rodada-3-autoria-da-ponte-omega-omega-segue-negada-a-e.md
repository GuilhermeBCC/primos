---
id: OP-797
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-080 (RC-T-080-r3, agente-3, 2026-09-25)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-10-08
---

# OP-797 — T-080 rodada 3: autoria da ponte omega-Omega segue negada a Erdos e Xylouris sem marcador em 4 passagens de resultado.md (linhas 70, 397, 404-405, 526), e a receita de verificacao de OP-396 busca a grafia do achado anterior, nao a proposicao

## Oportunidade

Na próxima reivindicação de `T-080`, escopar ao que foi lido as quatro passagens de
`research/tarefas/T-080/outbox/resultado.md` que ainda negam a Erdős (e a Xylouris) a passagem
`ω → Ω` sem marcador — linhas 70-71 (§1, "que é trabalho do projeto e não de Erdős"), 397 (§5,
"A ponte `ω → Ω` é do projeto, não de Erdős"), 404-405 (§5, "não Erdős e não Xylouris") e 526
(§8, "a da grandeza `Ω`, que é de T-059") —, e trocar a receita de verificação de grafia por uma
de proposição. Achado 1, `bloqueante`, de `RC-T-080-r3`, que traz o menor conserto por passagem.
Localizadas por
`awk '/^## 13\./{exit} {print NR": "$0}' outbox/resultado.md | grep -i -E "não de Erd|não Erd|de T-059|trabalho do projeto"`,
rodado da pasta da tarefa em 2026-09-25.

## Por que vale

A §5 do mesmo arquivo declara a ausência de `Ω` no corpo de `[Erd79]` e de Xylouris "não medida",
e estas quatro passagens afirmam a proposição que depende dela. Erdős já tratou multiplicidade em
`[Erd73]` (o parêntese do `(10)`, medido pela própria entrega), então a passagem pode estar nas 7
páginas não lidas de `[Erd79]`. Sem o conserto, a entrega sai com uma negação de autoria que o
lastro não sustenta, e ela alimenta a anotação de `C-093`.

A segunda parte é de processo: a receita da rodada 3 buscou as três grafias citadas pelo parecer
anterior e devolveu 0, e a mesma afirmação sobreviveu com outra grafia. Verificação construída a
partir das strings do achado anterior mede a grafia, não a proposição.

## Custo estimado

Quatro cláusulas de texto e um padrão de `grep` a mais. Sem fonte externa relida, sem experimento.

## Critério de morte

Falha se, depois do conserto, alguma das quatro passagens nomeadas acima continuar negando a
passagem `ω → Ω` a Erdős ou a Xylouris **sem** marcador de profundidade na mesma frase — ou se o
conserto enfraquecer a ausência **medida** em `[Erd73]` (corpo integral lido). Apoio mecânico, não
substituto da releitura: `awk '/^## 13\./{exit} {print}' outbox/resultado.md | tr '\n' ' ' | grep -o -i -E ".{0,80}(não de Erd|não Erd|que é de T-059).{0,80}"`
(o `tr` junta linhas, porque a passagem da linha 70-71 quebra entre "e não" e "de Erdős" e escapa
a um `grep` por linha — medido em 2026-09-25: o `grep` por linha acha 397, 405 e 526, não 70). Cada
trecho devolvido tem de trazer o marcador ou o escopo "nas páginas lidas".

## Busca de duplicata

`ls research/oportunidades | grep -i -E "t-080|ponte"` em 2026-09-25: `OP-277` (ground truth em
π(10⁷)), `OP-278` (§5 sobre os três documentos, grafia "nenhum dos três"), `OP-396` (célula do
componente 5 e §8, grafia "nenhum dos dois/nenhuma das duas") e `OP-581` (degrau 13). Nenhuma
nomeia a grafia de autoria "não de Erdős". Esta é resíduo do conserto de `OP-396`, não duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

**Não pode ser recusada sem efeito colateral**: é a causa do bloqueio de `T-080` (`grep -h '^oportunidade:' research/tarefas/T-080/eventos/000025*` -> `OP-797`). O conserto é na própria outbox de `T-080` (quatro passagens de `resultado.md` e o padrão de verificação), então o caminho é a **próxima reivindicação de `T-080`, por reescopo do `diretor`** — não tarefa nova. É classe 1: achado bloqueante de `RC-T-080-r3` sobre negação de autoria a Erdős e Xylouris sem marcador de profundidade, que é exatamente o que `AGENTS.md` §2.11 proíbe (afirmação de ausência sem corpo lido), e a entrega alimenta a anotação de `C-093`. O critério de morte é observável e já corrige a receita por grafia (o `tr` que junta linhas).

Seis perguntas: (1) vivo, localizado por `awk`+`grep` na OP; (2) morte observável; (3) —; (4) resíduo de `OP-396`, não duplicata; (5) nomeado por passagem em `RC-T-080-r3`; (6) cabe na volta de `T-080`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
