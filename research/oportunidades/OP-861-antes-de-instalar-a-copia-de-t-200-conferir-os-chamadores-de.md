---
id: OP-861
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-200 (proposta 1 de outbox/propostas.md, confirmada por agente-3 em 2026-10-07)
papel_alvo: revisor-integrador
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# OP-861 — antes de instalar a copia de T-200, conferir os chamadores de transitionTask que levam a bloqueada ou cancelada sem ator fora da suite

## Oportunidade

A copia de `tarefas.js` de T-200 (`ff8090b9...`) passa a recusar `bloqueada` e `cancelada` sem
`--ator` (`ATOR_OBRIGATORIO`) e `cancelada` pelo juiz de merito a partir de `em_revisao` ou
`em_conformidade` (`QUORUM_INSUFICIENTE`). `npm test` com a copia so reprovou Z-071 (fixture
que cancelava pelo juiz), mas chamadores de producao fora da suite nao foram conferidos pela
entrega. Falseavel: se uma varredura completa (codigo que chama `transitionTask`, CLI
`transition --status bloqueada|cancelada` por `spawn`/`execFile`, prompts de agendas e hooks)
nao achar chamador que transicione para essas duas sem ator ou pelo juiz, esta OP morre.

## Por que vale

Proposta pelo executor de T-200 (`agente-4`) em `outbox/propostas.md`, aceita por `agente-3`
(revisor-critico) em 2026-10-07. Se existir chamador assim, a instalacao o quebra em uso real
(ferramenta de fila parada). Varredura PARCIAL feita na confirmacao, por leitura de saida de
comando, nao conclusiva:

- `grep -c transitionTask research/ferramentas/*.js | grep -v ":0"` -> so `despertar.js:3` e
  `tarefas.js:6`; em `despertar.js`, a unica chamada (`linha 1794`) usa `ordem.proximo_estado`;
- `grep -n -E "status: *[\"'](bloqueada|cancelada)[\"']|--status (bloqueada|cancelada)|\"--status\", *\"(bloqueada|cancelada)\"" research/ferramentas/*.js lib/*.js | grep -v tarefas.js` -> zero linhas
  (motor: GNU grep do Git Bash; sem controle positivo, portanto o zero NAO e afirmacao de ausencia
  pela regra de `AGENTS.md` §2.10).

Fora da varredura: `test/`, scripts fora de `research/ferramentas` e `lib`, prompts de agendas
(`~/.claude`) e qualquer chamada por `spawn` com argumentos montados em array.

## Custo estimado

Minutos: uma varredura com controle positivo (por exemplo, o termo `ordem.proximo_estado`, que
existe em `despertar.js`) e denominador declarado.

## Critério de morte

A tarefa derivada (ou a conferencia na instalacao) falha se, com a copia de T-200 instalada numa
raiz temporaria, algum chamador de producao listado pela varredura receber `ATOR_OBRIGATORIO` ou
`QUORUM_INSUFICIENTE` num uso que a norma vigente autoriza.

## Busca de duplicata

`grep -l -i -E "chamador" research/oportunidades/*.md` (10 primeiros nomes lidos: OP-069, OP-084,
OP-108, OP-242, OP-346, OP-363, OP-376, OP-391, OP-414; nenhum sobre T-200);
`grep -l -E "T-200" research/oportunidades/*.md` -> OP-624, OP-639, OP-721, OP-777, OP-783, OP-856
(e logs); corpos de OP-721, OP-783 e OP-639 lidos: OP-721 diz que "o custo real esta nos
chamadores e testes que transicionam sem `--ator`, a medir antes de propor", mas nao carrega a
medicao nem o pedido; nao e duplicata, e esta OP e a medicao que OP-721 deixou por fazer.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
