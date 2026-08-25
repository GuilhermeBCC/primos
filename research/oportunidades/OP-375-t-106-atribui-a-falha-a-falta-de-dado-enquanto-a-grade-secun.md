---
id: OP-375
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-106 / RC-T-106
papel_alvo: diretor
criado_em: 2026-08-24
medido_em:
  - research/ferramentas/retrospectiva.js@f565a7a6c8c7
  - research/tarefas/T-106/outbox/codigo/replay.js@dd7b0433fbea
  - research/tarefas/T-106/outbox/resultado.md@02f813fc798f
atualizado_em: 2026-08-24
---

# OP-375 — T-106 atribui a falha a falta de dado enquanto a grade secundaria e a serie de fechamentos apontam granularidade em lote

## Oportunidade

Corrigir a causa registrada em `research/tarefas/T-106/outbox/resultado.md` e no comentário
de `research/ferramentas/retrospectiva.js`: o critério de morte disparou, mas a entrega
atribui o resultado a "falta de dado" enquanto a grade secundária e a série de fechamentos
apontam que duas janelas são menores que a granularidade em lote observada.

## Por que vale

O diagnóstico atual prescreve esperar por mais dados. A medição já reproduzida em
`RC-T-106` distingue essa hipótese da explicação rival: aumentar de 5 para 21 instantes não
levanta as mesmas duas janelas, e a série apresenta dez zeros contíguos seguidos de salto
para 15. Sem a correção, uma repetição futura tende a reproduzir o mesmo bloqueio e a
documentação viva comunica uma causa que a própria entrega contradiz.

## Custo estimado

Baixo: correção textual em três trechos já nomeados pelo parecer, sem experimento novo,
seguida de nova entrega e revisão pelo fluxo. Os quatro achados menores do parecer também
cabem em edições locais de uma linha cada.

## Critério de morte

Se a reprodução já gravada em `research/tarefas/T-106/outbox/codigo/replay.js` mostrar que a
grade secundária eleva `W=0,5d` e `W=1d` acima do piso de 10, ou que a assinatura de lote
descrita na seção 7.1 não está nos dados, a correção causal proposta não se sustenta e a
tarefa derivada falha.

## Busca de duplicata

Executado `rg -n -i "T-106|falta de dado|granularidade de lote|janela.*lote"
research/oportunidades --glob '*.md'`. `OP-373` cobre a inversão da escolha de janela sob a
forma mediana; `OP-374` cobre o carimbo incorreto de `propor.js`. Nenhuma cobre a causa
contraditória que bloqueia `RC-T-106`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
