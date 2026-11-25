---
id: OP-1007
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-300 RC-T-300-r2
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# OP-1007 — A guarda de claim nativo nao detecta falsificacao coerente de evento e parecer

## Oportunidade

Um evento concluida real com tarefa_id editado e detectado por `tarefas.js verify` (EVENT_CHAIN_CORRUPT, medido por RC-T-300-r2), mas a guarda (d) nao chama a verificacao; fabricacao completa de evento com cadeia valida e de parecer inventado continua fora de alcance.

## Por que vale

Fecha ou delimita o limite declarado no paragrafo final da secao 11 do protocolo claim-nativo.

## Custo estimado

Baixo para citar `tarefas.js verify` no passo 3 do rito; medio para chamar a verificacao na guarda (custo do preflight nao medido).

## Critério de morte

Morre se a chamada de verify no preflight custar mais do que o ganho (medir o tempo).

## Busca de duplicata

[juizo] duplicata nao conferida por comando.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
