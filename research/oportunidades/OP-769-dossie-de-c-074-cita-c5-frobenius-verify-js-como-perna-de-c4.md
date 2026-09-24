---
id: OP-769
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-187 proposta 1 confirmada por agente-5
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# OP-769 — Dossie de C-074 cita c5_frobenius_verify.js como perna de c4 sem registrar que o cabecalho declara c5

## Oportunidade

Proposta 1 de `T-187`, confirmada por `agente-5`: `rg -n
'c5_frobenius|c₅|c5|c_5'
research/tarefas/T-187/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md`
acha L64, L71 e L173 tratando `c5_frobenius_verify.js` como parte da perna legada de
`c₄`; L53 declara `c₅` fora do escopo. O próprio dossiê não registra que o cabeçalho
do script declara uma verificação de `c₅`, fato documentado em `OP-675` com leitura
datada do cabeçalho. `T-187` corrigiu somente `Resultado esperado e obtido`; a seção
`Evidências` permanece sem essa ressalva.

## Por que vale

Registrar a divergência no dossiê permitiria ao leitor distinguir a transcrição da
célula legada de uma verificação de `c₄`. Sem isso, a ressalva fica em oportunidades
encerradas que o dossiê não cita.

## Custo estimado

Conserto textual curto, seguido de revisão; exige preservar a célula legada como
transcrição e não reclassificar o claim por inferência do nome do script.

## Critério de morte

A tarefa derivada falha se a seção `Evidências` ainda apresentar o script como
verificação de `c₄` sem qualificar a divergência do cabeçalho, ou se apagar a
transcrição histórica da célula legada.

## Busca de duplicata

`Get-Content` da `OP-675` congelada em `T-187` mostra que ela foi encerrada como
duplicata de `OP-240`; ambas tratam do ponteiro legado, enquanto esta oportunidade
trata da ressalva ausente no dossiê preparado. A proposta 1 de `T-187` apresenta a
distinção e foi confirmada por `propor.js confirmar --task-dir
research/tarefas/T-187 --ator agente-5 --aceitar 1`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
