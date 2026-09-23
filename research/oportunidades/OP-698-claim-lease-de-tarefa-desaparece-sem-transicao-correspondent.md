---
id: OP-698
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-177
criado_em: 2026-09-09
atualizado_em: 2026-09-23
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

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Outro defeito, vizinho de `OP-695`: a lease some sem evento. Hoje o `git status` do início desta sessão mostra ` D research/tarefas/T-174/lease/lease.md` e ` D research/rodadas/agente-3/lease/lease.md`, exemplos vivos de lease apagada que a tarefa derivada deve olhar antes de reproduzir. A memória do projeto registra um hook de autocommit (`git add -A` a cada turno) como suspeito a descartar ou confirmar.

Seis perguntas: (1) vivo; (2) morte exige reprodução por comando; (3) —; (4) sem duplicata; (5) conserto não nomeado, e a morte proíbe consertar sem reproduzir antes, o que é o certo aqui; (6) cabe se a reprodução vier primeiro.

### Verificação da hipótese do catch — 2026-09-15

`node --test --test-name-pattern 'OP-571: reentrega depois' research/testes/operacao.test.js`
passou, com diagnóstico em `2026-09-15T12:42:51.362Z`: uma transição
`executando -> resultado_entregue` rejeitada por `CODIGO_SEM_INTERFACE` preservou
`lease/lease.md` byte a byte e manteve seis eventos. Foram acrescentadas as duas
asserções à regressão; o teste só opera sua árvore temporária.

Leitura por `Get-Content research/ferramentas/tarefas.js` e localização por
`rg -n 'claimed|claimToken|acquireLease' research/ferramentas/tarefas.js`:
`claimed` começa nulo e só recebe aquisição quando o destino é `reivindicada`.
A entrega exige a claim existente, sem preencher essa variável. Portanto, o
`catch` condicionado a `claimed` não remove a claim nesse cenário reproduzido.

Esta medição descarta a hipótese específica para o código atual; não explica
o desaparecimento histórico em T-177, não prova que nunca houve outro caminho
e não justifica um conserto especulativo. A oportunidade permanece aberta até
haver reprodução da perda, conforme seu critério. Nenhuma lease real foi tocada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Conferência da janela histórica — 2026-09-15

`git show d6effc94:research/tarefas/T-177/lease/lease.md` identifica owner
`agente-1`, criação `2026-09-09T18:58:51.200Z` e expiração
`2026-09-09T22:58:51.200Z`. `git show 1ad00bdd --stat` registra a remoção no
commit de `2026-09-09T19:27:49Z`, portanto antes dessa expiração nominal.
Isso distingue esta perda da lease anteriormente expirada, tratada em OP-695;
não autoriza encerrar as duas como duplicatas. O timestamp do commit delimita
o registro da remoção, não identifica o instante nem o processo que a executou.

`git diff d6effc94 1ad00bdd -- research/tarefas/T-177/eventos research/tarefas/T-177/tentativas.jsonl`
não apresenta diferença. `git show d6effc94:research/ferramentas/tarefas.js`,
inspecionado nos usos de `claimed`, mostra a mesma restrição da implementação
atual: aquisição nessa variável somente no destino `reivindicada`.
Logo a hipótese de rejeição de entrega não ganha suporte na versão histórica.

`git show 1ad00bdd:research/ferramentas/lease.js`, na função `releaseLease`,
mostra validação de token seguida da remoção, sem registro do chamador. Esses
artefatos Git não permitem atribuir a remoção a essa função, a outro processo
ou a uma operação manual. Falta uma reprodução ou evidência de execução que
identifique a chamada; nenhuma dessas alternativas é declarada causa.
