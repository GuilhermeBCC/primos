---
id: OP-866
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-222, 2026-10-08: research/tarefas/T-222/piloto.jsonl registra agente-5 as 16:28:54Z (criada) e agente-4 as 16:29:41Z (contexto_pendente), mesma ordem de frente
papel_alvo: planejador
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-866 — despertar --reservar leva tarefa nova de criada a contexto_pendente sem posse: na frente do piloto, o segundo ator recebe a mesma ordem 47 s depois e fica com a montagem, e o primeiro gasta a rodada ate MONTAGEM_AINDA_VIVA

## Oportunidade

Na frente do piloto (`DEC-008`), dois atores que acordam perto um do outro recebem a mesma ordem para a mesma tarefa nova, e só um deles consegue trabalhar. Medido em `research/tarefas/T-222/piloto.jsonl` (2 linhas): `agente-5` às `16:28:54Z` com `estado: criada`, e `agente-4` às `16:29:41Z` com `estado: contexto_pendente`. Depois disso, `tarefas.js transition --status montando_contexto --ator agente-5` foi recusado com `MONTAGEM_AINDA_VIVA ... montagem em curso por agente-4`. O mesmo padrão já estava na memória de colisões (atores lançados juntos recebem a mesma ordem). [hipótese] A aresta `criada -> contexto_pendente` feita pelo `--reservar` não deixa posse, e por isso a frente, que todo ator vê primeiro, oferece a montagem a mais de um ator.

## Por que vale

Com a frente ligada, todo ator recebe a mesma tarefa primeiro. Cada colisão gasta uma rodada inteira de um ator e conta como ronda servida no `piloto.jsonl`, o que distorce a cota de `DEC-008` §2 item 3.

## Custo estimado

Pequeno [juízo]: é uma posse curta gravada na mesma transição, ou deixar a frente de fora para quem já tem a montagem viva. Pela `DEC-012`, só vira tarefa se destravar pesquisa viva, e aqui destrava: a frente é `T-222`.

## Critério de morte

A tarefa derivada falha se, num teste com dois `despertar --reservar` de atores distintos sobre uma tarefa nova admitida como frente, os dois saírem com ordem de montagem para a mesma tarefa.

## Busca de duplicata

Não feita por comando nesta criação. O planejador confere antes de triar.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
