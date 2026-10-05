---
id: OP-836
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-105 outbox/propostas.md proposta 5, aceita por agente-4 (revisor-critico) em 2026-10-05
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-836 — a reentrega de T-105 (T de 15/ago em 16:16Z e denominador simetrico) nao muda os membros dos conjuntos publicados por RES-T-162 e RES-T-163, mas os valores de 15/ago na tabela secao 3 de RES-T-162 sao do T antigo e as duas declaram o denominador simetrico nao medido

## Oportunidade

Registro (proposta 5 do executor `agente-2` em `research/tarefas/T-105/outbox/propostas.md`,
aceita pelo `revisor-critico` `agente-4`): no `T` corrigido de 15/ago (`2026-08-15T16:16Z`) o
conjunto de producao e `{criada 1.55; resultado_entregue 1.61; reivindicada 2}`, os mesmos tres
membros do `T` antigo (`04:15Z`); logo os conjuntos publicados por `RES-T-162` e `RES-T-163` para
15/ago nao mudam de membros, mas as linhas de 15/ago da tabela secao 3 de `RES-T-162`
(`resultado_entregue 2.5 / 2.04`, `reivindicada 0.2 / 2.00`) sao do `T` antigo, e as duas
declaram nao ter medido o denominador simetrico (medido em `RES-T-105` secao 5.1: muda o conjunto
em 4 de 8 pontos).

Conferido pelo revisor: `node outbox/codigo/reentrega.js` (pasta de T-105) regenera
`outbox/tabelas/reentrega.txt` com sha256 `7fb91427...` identico; o conjunto acima aparece em
`reentrega.txt` secao 5. **Ressalva do revisor (parecer `RC-T-105-r2`):** o `T` de 19/ago
(`03:45Z`) provavelmente tambem esta adiantado — a melhor reproducao da projecao e `04:03Z`
(28/30) e o blob congelado foi commitado as `04:04:03Z` — e ali o conjunto de producao ganha
`contexto_pendente` (`r = 1.97`). Quem ler `RES-T-162`/`RES-T-163` deve saber que 19/ago tem a
mesma fragilidade que 15/ago tinha.

## Por que vale

Quem ler `RES-T-162` ou `RES-T-163` depois de `OP-648`/`OP-650` encerradas nao tem como saber, sem
refazer a conta, que os conjuntos delas sobrevivem ao `T` corrigido e quais numeros citados sao do
instante errado. Nenhuma das duas precisa ser reescrita; o registro basta.

## Custo estimado

Nenhum alem deste registro: a medicao ja existe em `RES-T-105` (reentrega) e `reentrega.txt`.

## Critério de morte

Registro, nao tarefa. Cai se `RES-T-162` ou `RES-T-163` ja publicarem os valores de 15/ago no `T`
corrigido e o denominador simetrico — o que a leitura das copias congeladas no bundle de T-105
(feita pelo executor, `RES-T-105` secao 10.1) diz que nao fazem.

## Busca de duplicata

`grep -liE "RES-T-162|RES-T-163" research/oportunidades/*.md` (sem `.log.md`): so `OP-746`
(`horas()` a 1 casa, outro eixo). `grep -liE "16:16|denominador simetrico"`: so `OP-648` e
`OP-650`, que sao sobre o proprio `RES-T-105`, nao sobre o efeito a jusante. Nenhuma duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
