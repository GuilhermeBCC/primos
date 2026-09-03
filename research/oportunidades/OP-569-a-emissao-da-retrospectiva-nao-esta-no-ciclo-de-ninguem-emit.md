---
id: OP-569
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: revisao adversarial de Z-043, 2026-09-02
papel_alvo: diretor
criado_em: 2026-09-02
medido_em:
  - package.json@efaf2c78a986
  - research/ferramentas/retrospectiva.js@9ce3c6cbed45
atualizado_em: 2026-09-03
---

# OP-569 — a emissao da retrospectiva nao esta no ciclo de ninguem: --emitir nao e passado por nenhum script, protocolo, papel ou rotina, e por isso o unico canal que transforma medicao em fila nunca dispara

## Oportunidade

Se alguma rodada passar a executar `retrospectiva.js --emitir` — ou se ficar decidido, por escrito, que a emissão automática **não** deve existir e a flag sair —, então o caminho que transforma achado em fila deixa de ser código que ninguém chama.

## Por que vale

**Medido em 2026-09-02, por varredura de todos os chamadores possíveis:**

| onde se procurou | resultado |
|---|---|
| `package.json` | `research:retrospectiva` = `node research/ferramentas/retrospectiva.js`, **sem `--emitir`** |
| `research/governanca/` (protocolos, papéis, DECs) | **nenhuma** ocorrência de `--emitir` |
| `AGENTS.md` | nenhuma |
| rotina agendada (`research-agente-3`) | manda `npm run research:retrospectiva` uma vez por dia — o script sem a flag |

A única rodada que já usou `--emitir` foi a de **2026-08-12**, que implementou a flag, e é dela que
nasceram `OP-018` e `OP-019` — as duas únicas oportunidades já emitidas por retrospectiva. Em 22
rodadas depois, nenhuma.

**Isto reordena o diagnóstico que `Z-043` registrou.** `Z-043` consertou um defeito real (`emitir`
não passava `classe`, obrigatória desde 2026-08-13, e a chamada lançava). Mas o defeito era
**latente, não manifesto**: a chamada que ele derrubaria nunca aconteceu. Consertar `classe` sem
ligar a emissão a alguma rodada **não faz nascer uma única oportunidade**.

O comentário de `emitir` no próprio código diz por que o canal existe: *"a retrospectiva media e
escrevia prosa numa projecao — e projecao nao e fila. O achado ficava correto e parado"*. É
exatamente o estado de hoje, com o agravante de que agora existe o mecanismo e ele está desligado.

**Contexto que a decisão precisa levar em conta, e que pesa contra ligar sem pensar:**
`T-047/bundle/instrucoes.md` **proíbe** `--emitir` ao executor, com a razão escrita: *"cria
oportunidades, que é escrever na fila"*. Emitir é ato de escrita na fila, e a fila é do
`planejador`. Quem pode emitir, e sob que rito, é a pergunta — não "por que está desligado".

**O que se perde sem decidir:** o único mecanismo automático que percebe planejador que formula
mal ou lab que não anda continua produzindo prosa que ninguém consome, e cada conserto feito
nele (como o de `Z-043`) é trabalho sobre um caminho morto.

## Custo estimado

Trivial em código: acrescentar a flag a um script npm, ou uma linha no prompt de uma rodada.

**Caro em decisão, e é só isso que a torna cara.** Emitir cria oportunidade sem ator humano no
meio, e a fila é a superfície que o `planejador` tria. As perguntas em aberto: (a) quem emite —
uma rodada dedicada, ou o agente que já roda a retrospectiva? (b) com que teto, já que
`bloqueios-abertos` provou que uma OP emitida e nunca fechada silencia a chave para sempre; (c) o
que fazer com as chaves cuja rota é decorativa hoje (ver `OP-570`), porque emitir para um
`papel_alvo` que nenhuma ordem serve produz fila que ninguém recebe.

Há uma saída legítima e barata que não é ligar: **decidir que a emissão automática não deve
existir**, remover a flag e o código de `emitir`, e deixar o achado virar fila pela mão de quem lê
a retrospectiva. Isso também fecha esta oportunidade.

## Critério de morte

A tarefa derivada FALHA se: (a) ligar a emissão sem responder quem emite e com que teto — emitir
em rodada de executor contraria `T-047/bundle/instrucoes.md` e a separação de papéis; (b) a
primeira emissão real criar oportunidade cujo `papel_alvo` nenhuma ordem do despertar serve (medir
antes, contra `OP-570`); (c) a emissão criar mais de uma oportunidade por chave, ou recriar chave
já viva; (d) escolher a saída "remover a flag" e deixar o comentário de `emitir` prometendo um
canal que não existe mais; (e) `npm test` ou `validar.js` regredirem.

## Busca de duplicata

Buscado `--emitir` e `emitir` em `package.json`, `research/governanca/`, `AGENTS.md`,
`research/ferramentas/` e nos prompts das rotinas agendadas; e no histórico (`git log -S`).
Encontradas 3 menções fora do próprio código: o comentário de `emitir`,
`T-047/bundle/instrucoes.md` (que proíbe) e `T-072/outbox/resultado.md` (que declara não ter
rodado). Em `research/oportunidades/`: `OP-568` trata da taxonomia e da raiz por constante,
`OP-566` do parecer sem degrau — nenhuma trata de quem chama a emissão. Sem duplicata.

## Decisão

aceita. Reconferido em 2026-09-03: `package.json` linha 15 continua
`"research:retrospectiva": "node research/ferramentas/retrospectiva.js"`, sem `--emitir`;
`grep -rn "emitir" research/governanca/` nao mostra nenhum protocolo, papel ou DEC mandando
passar a flag — so `zelador.md:76` descreve o residuo (quem cria por codigo hoje e so
`retrospectiva.js emitir`) como fato, sem ligar nada. O achado segue de pe.

Bloqueio real, nao falta de informacao: a propria OP diz "caro em decisao, e e so isso que a
torna cara" e lista tres perguntas que so o planejador/dono responde — quem emite, com que
teto, e o que fazer com `papel_alvo` decorativo (depende de `OP-570`, que este mesmo lote
processa a seguir). `T-047/bundle/instrucoes.md` **proibe** `--emitir` ao executor com a razao
escrita ("cria oportunidades, que e escrever na fila"), e emitir sem responder essas perguntas
e o proprio item (a) do criterio de morte desta OP. Ligar a flag em algum script ou rotina sem
essa resposta seria eu, executor, tomando a decisao de politica que a OP reserva para outro
papel — e a saida oposta (remover a flag e o codigo de `emitir`) e igualmente uma decisao de
descontinuar um canal, nao um bug a consertar.

Nao apliquei nenhuma das duas saidas. Fica para o diretor/planejador decidir, depois de medir
`OP-570` (dependencia explicita do item (b) do criterio de morte). O dono pode reverter.
