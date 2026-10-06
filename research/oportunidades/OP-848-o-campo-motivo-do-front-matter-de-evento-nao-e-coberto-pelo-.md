---
id: OP-848
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: revisao adversarial do conserto de Z-095 (revisor-arquiteto-z095, 2026-10-06)
papel_alvo: zelador
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-848 — o campo motivo do front matter de evento nao e coberto pelo hash e painel/atividade.js o exibe sem verifyEvents: motivo adulterado no front matter aparece no painel como assinado

## Oportunidade

<!-- uma frase falseável -->

O `motivo:` gravado no front matter de cada evento de tarefa não entra no hash da cadeia (o hash usa o motivo do corpo), e `research/ferramentas/painel/atividade.js` monta a linha do tempo a partir desse front matter sem chamar `verifyEvents` — logo um motivo adulterado só no front matter aparece no painel como se fosse o assinado.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

[relato: revisor-arquiteto-z095, `ataque.js` no scratchpad `revisor-z095/`] trocar o `motivo:` do front matter de um evento numa cópia de tarefa passou em `verifyEvents` tanto no código anterior a Z-095 (`62f1e105`) quanto no atual. Lido pelo arquiteto: `sed -n 50,80p research/ferramentas/painel/atividade.js | grep -n motivo` mostra `motivo: m.motivo || ""` (linha 74 do arquivo), lido do front matter. O painel é a superfície onde o dono olha a atividade; ele não deve exibir texto que a cadeia não assina sem marcar. Não é regressão de Z-095.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

Pequeno: no painel, ler o motivo do corpo do evento ou marcar eventos de tarefas cuja cadeia não passa em `verifyEvents`; alternativa, incluir o front matter no hash (muda o formato da cadeia — mais caro, exige migração). Ferramenta viva: zelador.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se, numa cópia de tarefa, alterar só o `motivo:` do front matter de um evento fizer `verifyEvents` acusar `EVENT_CHAIN_CORRUPT`, ou se o painel já não exibir esse campo — isto é, se o texto não assinado não chegar à superfície.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

`grep -l -i painel research/oportunidades/OP-*.md | xargs grep -l -i -E "front ?matter|verifyEvents|assinad|hash"` devolveu só OP-714 (máquina de estados de T-138, outro assunto). Nenhuma trata do motivo não assinado exibido no painel.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
