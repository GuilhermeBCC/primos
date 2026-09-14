---
id: OP-580
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: RC-T-128 achado 3, reverificado por agente-1 em 2026-09-03
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-14
---

# OP-580 — bloqueios() indexa parecer por igualdade exata de alvo e ignora alvo em faixa: o portao PARECER_BLOQUEANTE_ABERTO de migrar.js e o backstop validateCriticalReviews compartilham o mesmo ponto cego

## Oportunidade

`bloqueios()` (`revisao-critica.js:100-108`) indexa os pareceres abertos e bloqueantes por
`p.alvo` cru, e quem chama faz `get(id)` — igualdade exata. Mas o repositorio suporta alvo em
faixa: `alvoCobre` (`revisao-critica.js:70-80`) existe para isso, e `pareceresDe` o usa. Um
parecer aberto e bloqueante com alvo `C-070..C-080` nao seria visto por
`promoteEntity` (`migrar.js:287`) nem por `validateCriticalReviews` (`validar.js:530`), que
compartilham a mesma chave exata: portao e backstop tem o mesmo ponto cego.

## Por que vale

A garantia declarada e mais larga que a entregue. `promoteEntity` promete recusar promocao de
entidade com parecer bloqueante aberto, e `validar.js` promete pegar a fase `migrada` com
parecer aberto como rede — as duas promessas valem so para alvo exato.

Escopo real hoje: **nenhum** parecer usa faixa sobre entidade —
`grep -rn "^alvo_entidade:.*\.\." research/revisoes/` devolve vazio. Nada esta desprotegido
neste instante, e por isso o achado nasceu `maior` e nao `bloqueante` em `RC-T-128`. O custo de
nao fazer e diferido: o primeiro parecer de lote sobre entidades abre o furo em silencio, e as
duas camadas falham juntas porque a causa e uma so.

## Custo estimado

Baixo, e o conserto preferivel e o que impede a divergencia de voltar: expor de
`revisao-critica.js` um `bloqueiosDe(projectRoot, id)` que ja aplique `alvoCobre`, e trocar os
dois `get` exatos por ele. Trocar so os dois `get` no lugar tambem resolve, mas deixa portao e
validador livres para divergir de novo.

## Critério de morte

Se um teste que grava um parecer `aberta`/`bloqueante` com `alvo_entidade: C-070..C-080` e
chama `promoteEntity` sobre `C-073` **nao** devolver `PARECER_BLOQUEANTE_ABERTO` depois do
conserto, o diagnostico esta errado e a causa nao e a chave de indexacao. E se `alvoCobre` for
removido do repositorio — isto e, se alvo em faixa deixar de ser suportado —, este achado morre
sozinho por nao ter objeto.

## Busca de duplicata

`grep -rln "alvoCobre" research/oportunidades/ research/zeladoria/` devolve apenas `OP-414`
(alvo declarado da exclusao de `legacy/`, objeto diferente — colide so no token "alvo").
`grep -rln "bloqueios(" research/oportunidades/` nao devolve nada. Nenhuma oportunidade aberta
cobre a indexacao por igualdade exata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
