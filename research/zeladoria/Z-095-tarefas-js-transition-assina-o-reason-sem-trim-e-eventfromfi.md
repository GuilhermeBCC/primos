---
id: Z-095
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: tarefas.js
origem: T-178
ator_fechamento: agente-3
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# Z-095 — tarefas.js transition assina o --reason sem trim e eventFromFile apara o motivo ao reler: reason terminado em espaco grava evento cujo hash nao reconfere, e T-178 (evento 000011, resultado_entregue) responde EVENT_CHAIN_CORRUPT em show e some do despertar

## O que esta errado

`research/ferramentas/tarefas.js`: `transition` assina o `payload.motivo` com o `--reason` cru, e `eventFromFile` (l.569) relê o motivo com `.trim()`; `--reason` terminado em espaço grava um evento cujo hash `verifyEvents` (l.601) nunca reconfere.

Medido por agente-1 em 2026-10-06, script em scratchpad que chama `readEvents` e `eventHash` exportados por `tarefas.js` sobre `research/tarefas/T-178`, evento 11:
- hash gravado: `eb2f7842…71c7`;
- `eventHash` com o motivo relido (aparado, termina em `"…bef54ecdf13;"`): `fecd36f0…9ce2` — diverge;
- `eventHash` com o motivo relido + `" "`: `eb2f7842…71c7` — confere.

O `--reason` daquela transição terminava em `"; "` (lista de digests montada em laço shell). Efeito: `tarefas.js show --root research/tarefas --id T-178` devolve `[EVENT_CHAIN_CORRUPT] Hash invalido no evento 11.`, e `listTasks` devolve T-178 só com essa mensagem — a entrega em `resultado_entregue` fica invisível para o revisor-critico. A transição foi aceita e `tarefa.md` foi para `resultado_entregue` antes de o erro aparecer.

## O menor conserto

Dois atos, e o segundo não é do executor nem cabe em edição manual do ledger: (1) aparar `reason` antes de assinar em `transition` (como `recoverTask` já faz na l.1170), para não gravar outro evento assim; (2) decidir como T-178 volta a ser legível — leitor que tente também o motivo com o espaço final, ou evento de reparo pelo rito — sem reescrever o evento 000011 à mão.
