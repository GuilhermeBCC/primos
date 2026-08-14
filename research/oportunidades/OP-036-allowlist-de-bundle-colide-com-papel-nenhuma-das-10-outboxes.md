---
id: OP-036
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-036 — Allowlist de bundle colide com papel: nenhuma das 10 outboxes tem propostas.md que agente-cientifico secao 9.5 exige, e propor.js fica contornado

## Oportunidade

A allowlist de outbox do bundle admite apenas resultado.md, enquanto o papel agente-cientifico secao 9.5 manda propor em outbox/propostas.md; nenhuma das 10 outboxes do repositorio contem propostas.md.

## Por que vale

As duas regras colidem e o executor tem de escolher. Em T-033 ele escolheu a allowlist e registrou as tres propostas dentro do resultado, o que contorna propor.js: o canal ficou vazio, propor.js listar nao retorna nada, e a porta PROPOSTAS_PENDENTES nao dispara. O revisor so decide as propostas se ler o corpo da entrega e souber que elas estao la. O custo de nao fazer e que o canal desenhado para forcar decisao sobre propostas nunca e usado, e propostas viram texto que ninguem e obrigado a decidir.

## Custo estimado

Baixo: acrescentar propostas.md a allowlist gerada pelo montador-contexto quando o papel do bundle o exigir, ou remover a exigencia do papel. A escolha entre as duas e de quem mantem o fluxo.

## Critério de morte

Contar quantas outboxes tem propostas.md antes e depois da correcao. Se ja houver alguma hoje, a colisao nao e geral e esta oportunidade morre; se depois da correcao continuar zero em 5 rodadas com propostas registradas no corpo da entrega, a causa nao era a allowlist.

## Busca de duplicata

Buscado por propostas.md, por allowlist e por outbox nos papeis, no ciclo-tarefa e na fila OP-001..OP-030. OP-027 trata de omissao de fonte em bundle, nao de colisao de allowlist com papel.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
