---
id: OP-179
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-055
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - research/ferramentas/tarefas.js@6cad24652671
atualizado_em: 2026-08-27
---

# OP-179 — tarefas.js le a allowlist da outbox em bundle/outbox/MANIFESTO.md e resolve a entrega em outbox/, e o executor que escreve no caminho errado e indistinguivel de outbox vazia

## Oportunidade

A allowlist que declara o que entregar mora em `<tarefa>/bundle/outbox/MANIFESTO.md`, mas a
entrega é resolvida em `<tarefa>/outbox/`, e nenhum documento do bundle diz isso ao executor.

## Por que vale

Medido em `research/ferramentas/tarefas.js`, função `validateDeliveryReady`:

```
sed -n '120,135p' research/ferramentas/tarefas.js
  const manifestPath = path.join(directory, "bundle", "outbox", "MANIFESTO.md");   # linha 121
  const file = resolveWithin(path.join(directory, "outbox"), relative, "entrega"); # linha 133
```

`DESPERTAR.md` §4 diz apenas *"escreva apenas na `outbox/`"*, e o único `MANIFESTO.md`
visível ao executor está em `bundle/outbox/`. O executor de `T-055` (`agente-3`) escreveu
`resultado.md` em `bundle/outbox/` e só descobriu o caminho certo ao rodar `propor.js`, que
cria `<tarefa>/outbox/propostas.md`.

O que se perde ao não fazer: quem não rodar `propor.js` entrega no caminho errado, e
`validateDeliveryReady` lança `DELIVERY_NOT_READY` — leitura indistinguível de agente que
não trabalhou. É a mesma classe de defeito que `OP-112` registra no despertar: a porta
recusa sem dizer o que fazer.

## Custo estimado

Baixo. Uma linha no `bundle/outbox/MANIFESTO.md` gerado por `montar-contexto.js`, nomeando o
caminho de entrega relativo à pasta da tarefa.

## Critério de morte

A tarefa derivada falha se `validateDeliveryReady` aceitar entrega escrita em
`<tarefa>/bundle/outbox/` — porque então os dois caminhos são equivalentes na prática e a
divergência é só de documentação, não de comportamento.

## Busca de duplicata

Buscado `outbox`, `MANIFESTO`, `allowlist`, `DELIVERY_NOT_READY` na fila. `OP-138` e `OP-150`
tratam de `propor.js`, não do caminho da entrega; `OP-112` trata do despertar. Nenhuma OP
aberta é esta. Relacionadas:
[[research/oportunidades/OP-112-duas-agendas-concorrentes-leem-o-mesmo-resultado-entregue-e-.md]].

## Decisão

**Encerrada em 2026-08-27.** O `bundle/outbox/MANIFESTO.md` gerado agora declara que cada
saída deve ser gravada em `<pasta-da-tarefa>/outbox/<caminho-listado>` e marca a própria
`bundle/outbox/` como cópia congelada somente para leitura. A validação continua resolvendo
contra a outbox real; apenas a ambiguidade documental foi removida.

Regressão executada por
`node --test --test-name-pattern "montagem publica bundle" research/testes/operacao.test.js`:
**1 passou, 0 falhou**, conferindo tanto o destino real quanto o aviso sobre a cópia.
