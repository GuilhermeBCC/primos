---
id: OP-357
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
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

Encerrada em 2026-08-24 pela integração de `T-103`, evento 18
(`dff3cbb4-3465-4f7b-9908-9e34d5f86b51`). O conserto canônico em
`research/ferramentas/revisao-critica.js` rejeita ausência, vazio e a sentinela textual
`"true"` antes de qualquer escrita. A regressão em `research/testes/operacao.test.js`
exercita a CLI com `--ator` nu e o round-trip exato de um ator válido. O comando
`node --test --test-name-pattern="OP-108|OP-357" research/testes/operacao.test.js`
passou 1 teste, 0 falhas, antes do fechamento; `RC-T-103` está resolvida.
