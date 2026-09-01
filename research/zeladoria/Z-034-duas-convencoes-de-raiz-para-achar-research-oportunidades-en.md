---
id: Z-034
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: tarefas.js
origem: proposta 2 do executor de T-146, confirmada por sub-auditoria-critico em 2026-09-01
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-034 — duas convencoes de raiz para achar research/oportunidades entre tarefas.js e despertar.js

## O que esta errado

`research/ferramentas/tarefas.js:300` (`estadoDaOportunidade`) e `:337`
(`oportunidadeDoUltimoBloqueio`) resolvem a pasta de oportunidades por
`path.join(path.resolve(root), "..", "oportunidades")` — relativo ao cwd — enquanto
`research/ferramentas/despertar.js:563` (`congelamentoPesquisaAtivo`) e o `causaDoBloqueio` de
T-146 resolvem por `path.resolve(PROJECT_ROOT, root)`. Com cwd fora da raiz do projeto e
`--root research/tarefas`, `despertar.js` acha as tarefas e `tarefas.js` nao acha as
oportunidades: `estadoDaOportunidade` devolve `estado: null`, que `bloqueiosAbertos` nao
conta como `aberta`, e o portao `BLOQUEIO_AINDA_ABERTO` deixa de barrar em silencio (medido
em RC-T-146, caso A3: OP ausente do disco sai de `bloqueada` sem `--superar-bloqueio`).

## O menor conserto

`tarefas.js` derivar a raiz absoluta uma vez (`path.resolve(PROJECT_ROOT, root)`, como
`despertar.js` ja faz, ou receber a raiz ja absoluta de quem chama) nos dois leitores de
oportunidade; um teste que chama `transitionTask` com cwd trocado e `root` relativo e
espera `BLOQUEIO_AINDA_ABERTO`. O padrao do teste de cwd ja existe em
`research/testes/operacao.test.js:1217`.
