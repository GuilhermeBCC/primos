---
id: OP-1010
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-301
papel_alvo: agente-cientifico
criado_em: 2026-11-26
atualizado_em: 2026-11-27
---

# OP-1010 — montar-contexto.js usa allowlist padrao so com resultado.md e ignora prova.md e evidencia.md pedidos pelo contrato

## Oportunidade

O padrão options.outbox de montar-contexto.js (só resultado.md) recusa prova.md e evidencia.md que o contrato de tarefas de claim pede; derivar a allowlist do contrato elimina o OUTBOX_DENIED.

## Por que vale

T-299 e T-301 entregaram os dois arquivos fora da allowlist; o integrador precisa decidir caso a caso.

## Custo estimado

Pequeno: ler os nomes de arquivo do contrato ou exigir a opção --outbox na montagem.

## Critério de morte

Falha se a derivação aceitar um nome que o contrato não cita, ou se tarefas existentes passarem a ser reprovadas.

## Busca de duplicata

montar-contexto.js, linha 981 (sed -n 975,990p); RC-T-301 A7. Duplicata não buscada por este ator.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
