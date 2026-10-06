---
id: OP-736
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: passivo-cientifico
estado: recusada
origem: T-155
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-736 — criterio de morte 2 de T-155 (nenhuma entidade migrada aponta para legado) passou por vacuidade, e nao foi exercitado contra caso real

## Oportunidade

Quando a primeira entidade de `research/migracao/propriedade.md` alcançar a fase `migrada`,
reexecutar `medir-dedup-t155.js` (ou o censo do indexador de `outbox/codigo/indexar-corpus.js`,
promovido) contra esse caso real e conferir que a decisão de dedup para aquela entidade
específica manteve o ponteiro do lado `research/`.

## Por que vale

`propriedade.md` tem zero entidades em fase `migrada` neste `git_head` (261 `preparada`, 374
`validada`). O critério de morte 2 de T-155 — "nenhuma entidade em fase `migrada` continua
apontando para `fontes-legadas`" — nunca foi exercitado contra um par onde a escolha de lado
muda o resultado: só contra `preparada`/`validada`, onde o lado legado já é o autoritativo e
a escolha é vácua. Sem esta medição, o critério de morte continua sendo uma afirmação sobre o
código (a lógica de `indexar-corpus.js` escolhe `research/` quando `origem_atual = research`),
não uma observação do comportamento migrado. Não fazer deixa a T-155 com um critério de morte
que nunca reprovou nada porque nunca teve como.

## Custo estimado

Baixo — não é pesquisa nova, é reexecução instrumentada de uma medição que já existe
(`medir-dedup-t155.js`) no primeiro caso real disponível, no momento em que ele existir. O
custo real é o de esperar a primeira migração, não o da medição em si.

## Critério de morte

Falha se, quando a primeira entidade migrar, a medição mostrar que o índice devolveu o
ponteiro para `fontes-legadas` para aquela entidade específica, apesar da fase declarada
`migrada` em `propriedade.md`.

## Busca de duplicata

Buscado por `T-155`, `fase migrada`, `entidade migrada` e `migrada.*legado` em
`research/oportunidades/*.md`: nenhuma oportunidade aberta cobre este par específico
(criterio de morte 2 de T-155 sem entidade migrada para testá-lo). Achados próximos mas
distintos: `OP-531` (promoção a `migrada` sem degrau no fluxo) e `OP-417` (fase
`legado-projetado` transfere autoridade para `research/`) tratam do mecanismo de promoção de
fase, não da lacuna de teste do critério de morte de T-155.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a condição de disparo não existe.** A OP só tem objeto quando a primeira entidade de `propriedade.md` chegar à fase `migrada`, e hoje nenhuma chegou: `AGENTS.md` §4 registra as 630 entre `legado`, `preparada` e `validada`, e `OP-709` mede 0 `migrada`. Além disso `T-155` está `bloqueada` e o índice que ela mede não foi promovido. Reabrir no dia da primeira migração.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
