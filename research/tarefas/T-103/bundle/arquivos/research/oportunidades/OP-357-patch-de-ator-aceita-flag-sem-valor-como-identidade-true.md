---
id: OP-357
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-103
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-357 — Patch de ator aceita flag sem valor como identidade true

## Oportunidade

Corrigir a proposta da `T-103` para que `--ator` sem argumento seja rejeitado,
em vez de persistido como a identidade sentinela `true`.

## Por que vale

O parser da CLI converte flag sem valor na string `"true"`, e a guarda proposta
aceita toda string nao vazia. Em ensaio isolado do patch, `ator: "true"` criou
e releu um parecer com `ator_relido: "true"`. Sem o ajuste, o defeito de
`OP-108` sobre parecer sem identidade real continua aberto sob outra grafia.

## Custo estimado

Muito baixo: rejeitar `ator === "true"` e acrescentar uma invocacao CLI com
flag nua ao teste de ausencia. O round-trip nominal e a ausencia de migracao
retroativa ja sobreviveram.

## Critério de morte

O conserto falha se `criar ... --ator` sem valor terminar com codigo zero,
criar qualquer arquivo, ou se o round-trip de um ator valido deixar de ser
exato. Tambem falha se tocar parecer preexistente.

## Busca de duplicata

O comando `rg -n -i "ator.*true|flag.*sem valor|sentinela.*true|--ator.*valor"
research/oportunidades research/revisoes research/tarefas --glob "*.md"`
encontrou o parecer `RC-T-103` e a entrega da propria tarefa, mas nenhuma
oportunidade anterior para a sentinela da flag. `OP-108` e a origem mais ampla
do conserto; este registro contem o contraexemplo novo que bloqueia a proposta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
