---
id: OP-466
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-094 (atestado de rito de sub-agente-1-c, 2026-08-26)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-28
---

# OP-466 — julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade e nao o que parte de em_revisao: agente-2 saiu de em_revisao para bloqueada em T-094 (evento 000009) e depois reivindicou e executou o conserto que aquele bloqueio exigiu, sem que nenhuma porta barrasse

## Oportunidade

`exigirSeparacao` monta a lista de julgadores em `research/ferramentas/tarefas.js:608-609`:

```
const bloquearamNoRito = atoresDe(eventos, "bloqueada", "em_conformidade");
const julgadoresDaEntrega = [...devolvedores, ...criticoAbriu, ...criticoFechou, ...bloquearamNoRito];
```

`atoresDe(eventos, destino, origem)` (`:540-552`) exige `estado_anterior === origem`. Logo
**so** o bloqueio que parte de `em_conformidade` (a aresta de `OP-354`) entra na lista. O
bloqueio que parte de `em_revisao` — a aresta que `OP-081` instalou, e a saida que
`DESPERTAR.md` §5 prescreve para `PARECER_BLOQUEANTE_ABERTO` — nao entra em lista nenhuma.

Quem sai de `em_revisao` para `bloqueada` **sem** ter aberto o `em_revisao` fica invisivel as
quatro guardas de `montando_contexto`, `contexto_pronto`, `reivindicada` e `executando`, e
executa o conserto do defeito que ele mesmo nomeou.

## Por que vale

Medido ao vivo em `T-094`, e o proprio executor da volta 2 registrou a suspeita em
`research/tarefas/T-094/outbox/resultado.md:600-620` ("Nota ao revisor — nao faz parte do
conserto, e nao consegui rotea-la"): a allowlist da outbox daquele bundle era so
`resultado.md`, entao ele nao teve canal de proposta nem de oportunidade. Esta OP e o
roteamento que faltou.

Tabela de transicoes, produzida por
`awk -F': ' '/^estado_anterior/{a=$2} /^estado_destino/{d=$2} /^ator/{print a" -> "d" ["$2"]"}' research/tarefas/T-094/eventos/*.md`:

| evento | transicao | ator |
|---|---|---|
| 000008 | `resultado_entregue -> em_revisao` | `agente-3` |
| **000009** | **`em_revisao -> bloqueada`** | **`agente-2`** (motivo julga o merito: *"a causa que ele mediu segue de pe"*, *"em_conformidade apagaria essa medicao"*; cita `OP-345`) |
| 000013 | `contexto_pronto -> reivindicada` | **`agente-2`** |
| 000014 | `reivindicada -> executando` | **`agente-2`** |
| 000015 | `executando -> resultado_entregue` | **`agente-2`** |
| 000016 | `resultado_entregue -> em_revisao` | `agente-3` |
| 000017 | `em_revisao -> em_conformidade` | `agente-3` |

Aplicando a lista de `:608-609` a estes eventos: `devolvedores` = vazio (nenhum destino
`devolvida`); `criticoAbriu` = `[agente-3]`; `criticoFechou` = `[agente-3]`;
`bloquearamNoRito` = vazio, porque `000009` parte de `em_revisao` e nao de `em_conformidade`.
`agente-2` nao esta em nenhuma. As tres transicoes `000013`/`000014`/`000015` existem no
ledger — a porta nao barrou, e essa e a medicao.

**O par que a separacao existe para impedir formou-se:** quem mediu o defeito e quem o
consertou. Em `T-094` o dano nao se materializou (o texto do conserto era ditado por
`RC-T-094`, de `agente-3`, e este atestado de rito reconferiu as seis subtracoes contra as
saidas brutas), mas a porta nao foi o que segurou.

**Nao e duplicata de `OP-390` nem de `OP-354`, e o residuo e delas.** `OP-390` (encerrada)
mediu que as trancas viviam dentro do bloco `previous === "devolvida"`; o conserto as tirou
de la e passou a aplica-las em `reivindicada`/`executando`. Em `T-049`, o caso que `OP-390`
mediu, `agente-2` tambem **abriu** o `em_revisao`: `grep -h "estado_anterior:\|estado_destino:\|^ator:" research/tarefas/T-049/eventos/000008-tarefa-transicao.md`
da `resultado_entregue -> em_revisao [agente-2]`, e o `000009` da `em_revisao -> bloqueada
[agente-2]`. Por isso `criticoAbriu` passou a pega-lo e a OP fechou. `T-094` e o caso irmao que o conserto nao alcanca: o ator que
bloqueou **nao** foi o que abriu. `OP-354` acrescentou `bloquearamNoRito`, mas so a aresta
`em_conformidade -> bloqueada`, do integrador. A aresta do critico ficou de fora das duas.

## Custo estimado

Baixo. Uma linha em `tarefas.js:608` — trocar a leitura unica por `em_revisao` **e**
`em_conformidade` como origens de `bloqueada` — mais a varredura das tarefas ja fechadas para
medir quantas outras passaram por esse par. A parte cara e a varredura, nao o conserto, e ela
e o que diz se isto e um caso ou um padrao.

## Critério de morte

Morre se a varredura de todas as tarefas com evento `em_revisao -> bloqueada` mostrar que em
**nenhuma** delas o mesmo ator voltou a `reivindicada`, `executando` ou `montando_contexto` na
volta seguinte, alem de `T-094` — porque entao a aresta nao e um caminho usado e fecha-la e
zelo sem massa. Morre tambem se a leitura do codigo mostrar que outra guarda, fora de
`exigirSeparacao`, ja barra esse par: basta um caso em que a transicao seja recusada.

## Busca de duplicata

Tres greps, sobre `research/oportunidades/*.md` com os historicos `.log.md` excluidos, e cada
acerto lido:

1. `grep -rln "bloquearamNoRito" research/oportunidades/` — **1** acerto, e e este proprio
   documento. Nenhuma OP anterior nomeia a variavel.
2. `grep -rl -- "em_revisao -> bloqueada" research/oportunidades/*.md | grep -v "\.log\.md"` —
   **8**, dos quais 7 anteriores: `OP-081` (instalou a aresta), `OP-083`, `OP-096`, `OP-111`,
   `OP-195`, `OP-358` (dois criticos no mesmo degrau de veredito), `OP-390` (o caso irmao,
   acima). Nenhuma mede a origem da aresta dentro de `julgadoresDaEntrega`.
3. `grep -rl "julgadores\|julgou esta tarefa" research/oportunidades/*.md | grep -v "\.log\.md"` —
   **7**, dos quais 6 anteriores: `OP-125`, `OP-220`, `OP-241`, `OP-322`, `OP-390`, `OP-413`.
   `OP-413` (encerrada) e a face espelhada disto na **selecao** do `despertar.js`, nao na
   guarda de `tarefas.js`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
