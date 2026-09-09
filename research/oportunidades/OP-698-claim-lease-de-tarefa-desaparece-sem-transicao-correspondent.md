---
id: OP-698
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-177
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# OP-698 — Claim lease de tarefa desaparece sem transicao correspondente

## Oportunidade

Existe caminho no fluxo que apaga `research/tarefas/<ID>/lease/lease.md` de uma claim viva SEM gravar evento de transicao, e a tarefa fica em `executando` sem lease e sem como fechar. Medido em T-177 por `git ls-tree` (comandos meus, 2026-09-09T19:36Z UTC): `lease/lease.md` PRESENTE no commit `d6effc94` (2026-09-09T19:00:56Z) e o diretorio `lease/` sem nenhum arquivo rastreado no autocommit `1ad00bdd` (2026-09-09T19:27:49Z). Entre os dois, o `tentativas.jsonl` seguiu em 6 eventos: nenhuma transicao. Causa NAO determinada.

O que foi descartado, com o comando/leitura que descartou:

- **Caminho de transicao** (`research/ferramentas/tarefas.js:1316`): `if (status === "resultado_entregue") releaseLease(path.join(directory, "lease"), options.claimToken);` — a claim so e solta nesse destino, e nenhuma transicao para `resultado_entregue` existia na janela (o evento `seq 7` so foi gravado por mim depois, em 2026-09-09T19:37:35.644Z).
- **`substituirRenomeando`** (`research/ferramentas/lease.js:170-186`): o caminho de falha move o destino para `${destino}.substituido-<uuid>` antes de recolocar e so apaga a sobra no sucesso; se tivesse morrido no meio, existiria `lease.md.substituido-*` no diretorio. Nao existe sobra alguma. Nao explica.
- **`recoverTask`** (`research/ferramentas/tarefas.js:1029-1033`, `finally { releaseLease(leaseDir, lease.token); }`): conferido — `leaseDir` ali e `path.join(directory, "lease", "mutacao")`, a lease de MUTACAO, nao a claim. Nao explica. (Pista levantada pelo dono e conferida por mim antes de citar.)

O que ficou ABERTO e nao foi reproduzido:

- **`tarefas.js:1321`**, no `catch` da transicao: `try { releaseLease(path.join(directory, "lease"), claimed.token); } catch {}`. Uma transicao que reivindica a claim no proprio ato e depois FALHA num portao solta a claim e nao grava evento — exatamente a assinatura observada (lease some, contador de eventos nao anda). Nao testei se foi isso; T-177 tem portao que reprova de fato (`CODIGO_SEM_INTERFACE` me barrou em 2026-09-09T19:36:31Z), entao a hipotese e plausivel e barata de checar.
- Expiracao por TTL nao explica sozinha o SUMICO do arquivo, mas nao foi medida.

## Por que vale

Sem lease e sem transicao, a tarefa fica travada: o unico jeito honesto de sair e readquirir por `lease.js acquire` (foi o que fiz em T-177), e o jeito desonesto — escrever `lease.md` a mao — forja registro. Um fluxo que empurra o agente para essa escolha e passivo de governanca, nao inconveniencia. Nao fazer mantem o convite aberto.

## Custo estimado

Baixa. Se a hipotese do `catch` estiver certa, a reproducao e uma transicao auto-reivindicada contra um portao que reprova, em arvore temporaria; o conserto e decidir se o `catch` deve preservar a claim de quem ja a detinha. Caro so se a causa estiver fora desse caminho.

## Critério de morte

Falha se a tarefa derivada nao exibir, por comando com hora em UTC, uma reproducao que faz `lease/lease.md` desaparecer sem evento novo em `tentativas.jsonl`; ou se propuser conserto sem essa reproducao; ou se o conserto passar a criar `lease.md` fora de `lease.js`.

## Busca de duplicata

`grep -rln "lease" research/oportunidades/*.md` devolve 104 arquivos (a palavra e comum na fila). Cruzando com `grep -lEi "desapare|sumi|ausente|perdid"` sobram 5 (OP-029, OP-030, OP-077, OP-099, OP-112); pelos titulos tratam de executor morto deixando tarefa orfa, despertar/reservar, aresta de devolucao, ordem de destravar e agendas concorrentes — li os titulos, nao os corpos. Nenhuma OP encontrada sobre o ARQUIVO da claim sumir sem transicao.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
