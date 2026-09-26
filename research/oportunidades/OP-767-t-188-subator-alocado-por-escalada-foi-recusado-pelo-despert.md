---
id: OP-767
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: sem_desfecho
origem: rodada codex-ator-d de T-188: npm run research:despertar -- --ator sub-codex-ator-d-a --tarefa T-188 --reservar retornou --tarefa e exclusivo do subator alocado por uma ordem de esgotamento; sem transicao
papel_alvo: zelador
criado_em: 2026-09-23
atualizado_em: 2026-09-25
---

# OP-767 — T-188: subator alocado por escalada foi recusado pelo despertar com --tarefa

## Oportunidade

Na rodada de `codex-ator-d`, `npm run research:despertar -- --ator codex-ator-d --reservar` serviu ordem de escalada de T-188 com `subator: sub-codex-ator-d-a` e instruiu o despertar vinculado. O subator executou `npm run research:despertar -- --ator sub-codex-ator-d-a --tarefa T-188 --reservar` e recebeu `--tarefa e exclusivo do subator alocado por uma ordem de esgotamento; atores comuns seguem a prioridade global`. Nenhuma transição em T-188 resultou. A causa interna dessa recusa não foi medida.

## Por que vale

O mecanismo de esgotamento prometeu uma rota para T-188, mas a recusa impediu a única tentativa permitida naquela rodada. Sem reparar ou explicar a guarda, novas escaladas podem consumir uma rodada sem mover a tarefa.

## Custo estimado

Reprodução em fixture e inspeção da relação entre ordem de esgotamento e verificação de `--tarefa`. A dificuldade é preservar leases e separação sem usar uma segunda identidade como tentativa informal.

## Critério de morte

Falha se uma ordem de esgotamento que nomeie um subator ainda produzir, para esse mesmo nome e tarefa, a recusa de exclusividade acima antes de qualquer guarda legítima de lease ou estado.

## Busca de duplicata

Lida a ordem JSON do despertar de `codex-ator-d` e a resposta textual do despertar vinculado do subator nesta rodada. Não foi feita busca exaustiva de duplicata nem inspeção da implementação após a recusa, para não transformar a rodada em uma segunda ordem.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-202`.

Seis perguntas: (1) vivo — a causa, que a OP deixou sem medir, aparece por leitura: `despertar.js:1574` aceita só `^sub-agente-`, `nomearSubator` (linha 574) cunha `sub-<pai>-<sufixo>` para qualquer pai (`grep -n`, 2026-09-24); (2) morte observável em fixture; (3) código existe; (4) sem duplicata; (5) conserto nomeado nesta decisão; (6) cabe. Classe 1: a rota de escalada falha para todo pai `codex-*`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
