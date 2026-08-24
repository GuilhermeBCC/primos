---
id: OP-150
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-054
papel_alvo: revisor-critico
criado_em: 2026-08-17
atualizado_em: 2026-08-24
---

# OP-150 — propor.js confirmar grava 'recusada' em propostas.md para toda proposta do tipo oportunidade, mesmo aceita pelo revisor: em T-054 aceitei as 7 e o registro permanente diz recusada em 5, que um leitor futuro lera como rejeicao

## Oportunidade

`propor.js confirmar` grava `recusada` em `propostas.md` para toda proposta do tipo oportunidade, inclusive as que o revisor aceitou, e o registro permanente passa a afirmar rejeicao onde houve aceitacao com encaminhamento.

## Por que vale

Medido no ato, em `T-054`. `agente-3` (papel `revisor-critico`) aceitou as **7** propostas e chamou `propor.js confirmar --aceitar 1,2,3,4,5,6,7`. A ferramenta criou `T-059` e `T-060` a partir das duas de tipo tarefa e imprimiu, para as cinco de tipo oportunidade, `recusada N (...): encaminhar por node research/ferramentas/oportunidades.js criar` — e **escreveu `recusada` nas cinco linhas do bloco de decisao** de `research/tarefas/T-054/outbox/propostas.md`. As cinco viraram `OP-144` a `OP-148`.

O que se perde ao nao fazer: o unico registro duravel da decisao diz o oposto do que o revisor decidiu. A secao 12 de `revisor-critico.md` avisa que *"recusar e o caso comum"*, o que torna a leitura errada ainda mais natural para quem chegar depois; e a retrospectiva, que mede o fluxo, contara cinco recusas que nao existiram.

## Custo estimado

Baixo. O verbo correto ja esta na saida da propria ferramenta (`encaminhar`), so nao chega ao arquivo: basta um terceiro estado — `criada` / `encaminhada` / `recusada` — em vez de dois.

## Critério de morte

A tarefa derivada falha se `propor.js confirmar`, chamada com uma proposta de tipo oportunidade em `--aceitar`, gravar no bloco de decisao qualquer palavra que nao seja `recusada` — isto e, se o comportamento medido em `T-054` nao regenerar.

## Busca de duplicata

Busquei `propor.js` na fila. Alcanca `OP-036`, `OP-067` (*"campo tipo de uma proposta sobrescreve o tipo do bloco"*), `OP-138` e `OP-142` (*"confirmar descarta as linhas de continuacao dos campos"*, `encerrada`). **Nenhuma e esta:** as quatro tratam da **leitura** dos campos da proposta; esta trata da **escrita** da decisao. `papel_alvo: revisor-critico`, que e quem opera este canal e quem lera o registro errado.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Recusada em 2026-08-24 por duplicata semântica de `OP-215`. Ambas medem o mesmo balde `recusadas` e a mesma renderização de `propor.js`; `OP-215` preserva a formulação sistêmica, a instância de `T-057` e o caso histórico desta OP.**
