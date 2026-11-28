---
id: research.historico.governanca-dec-006-oportunidade-sem-desfecho-ganha-estado-proprio
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | arquiteto | decisao do dono sobre a pergunta 7.1 do dossie de T-167 (research/tarefas/T-167/outbox/resultado.md), oportunidade de origem OP-651 | criacao | a maquina de estados da oportunidade nao tem saida de `em_tarefa`, e nenhum dos cinco estados existentes serve para tarefa que terminou sem resolver: `encerrada` exige apontar o artefato resolvedor (schema linha 47) e nada resolveu, `aceita` e `aberta` devolvem a OP a fila do planejador cuja guarda de duplicata e cega em 29 de 29; sem estado novo registrado como norma, os 25 documentos orfaos continuam mentindo `em_tarefa` para a triagem seguinte | fadd3a150060 |
| 2 | 2026-11-27 | revisor-integrador | T-309 | extensao | T-309 (Z-109 parte b): nota datada de 2026-11-27 no fim da secao 6 registra a decisao do dono de ligar OP a tarefa em tarefas.js create --oportunidade, autorizada so para este ato; gancho de saida (6d) e faixa falhou/cancelada (6b) seguem abertos. Instalada pelo integrador a partir do diff de T-309; a frase de 2026-09-07 nao foi reescrita | e2f049cabcac |
