---
id: OP-579
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: RC-T-128 achado 2, reverificado por agente-1 em 2026-09-03
papel_alvo: diretor
criado_em: 2026-09-03
atualizado_em: 2026-09-10
---

# OP-579 — o portao 2 de migrar.js promote (DOSSIE_DIVERGE) tem cobertura zero em teste: toda entidade da suite e TST-NNN e nao casa com ^C-[0-9]+$, entao o portao e pulado inclusive no caminho feliz

## Oportunidade

O portao 2 de `promoteEntity` (`migrar.js:292-298`) esta atras de
`if (/^C-[0-9]+$/.test(entityId))`. Todas as entidades da suite de promocao sao `TST-001`,
`TST-002`, `TST-003` e `TST-404` (`research/testes/nucleo.test.js:414-473`), e nenhuma casa
com esse padrao — entao `comparePreparedClaim` nunca e chamada de dentro de `promoteEntity`
em teste, nem no caminho de recusa nem no caminho feliz. `grep -rn "DOSSIE_DIVERGE"
research/testes/` devolve vazio.

## Por que vale

O portao existe para impedir que uma entidade cujo dossie divergiu do REGISTRY congelado
receba autoridade canonica. Ele funciona — mas nada o defende de regressao: remover as sete
linhas do portao deixa `npm test` verde, e o defeito so apareceria na primeira promocao real
de um `C-NNN` divergente, isto e, depois do ato.

O contraste com o achado irmao e o argumento: o achado 1 de `RC-T-128` (`OP-530`, encerrada)
era codigo morto que so foi pego porque alguem leu a linha. O portao 2 esta na mesma posicao
hoje — correto por inspecao, indefeso por regressao.

Medicao de 2026-09-03: `promote --entidade C-073 --seco true` devolve `comparacao.ok: true`.
Em 2026-08-31 a mesma chamada devolvia `DOSSIE_DIVERGE ... enunciado legado diverge`. O dossie
de `C-073` foi consertado entre as duas datas, e com ele desapareceu o unico caso de producao
que exercitava a recusa. Nao ha mais nem execucao ad-hoc que a demonstre.

## Custo estimado

Baixo. Dois casos na suite que ja existe: uma entidade `C-NNN` cujo dossie diverge do REGISTRY
congelado da raiz temporaria, esperando `DOSSIE_DIVERGE`; e um caso convergente, para que o
portao tambem seja atravessado no verde. A raiz temporaria de `nucleo.test.js` ja monta
`obsidian/C-001.md` e um REGISTRY parseavel (linha 70), entao a fixture existe.

## Critério de morte

Se, com os dois casos escritos, remover o portao 2 inteiro de `migrar.js` **continuar** deixando
`npm test` verde, o diagnostico esta errado e a cobertura nao e o que falta. E se
`comparePreparedClaim` passar a ser chamada incondicionalmente para toda familia de entidade,
este achado morre sozinho — o `if` que o causa deixa de existir.

## Busca de duplicata

`grep -rln "DOSSIE_DIVERGE\|portao 2" research/oportunidades/ research/zeladoria/` devolve
`OP-486` (exclusao de `legacy/`, objeto diferente) e `OP-530` (achado 1 de `RC-T-128`, guarda
pos-escrita, **encerrada** e consertada em `migrar.js:322-326` com regressao em
`nucleo.test.js:466`). Nenhuma cobre a cobertura do portao 2.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
