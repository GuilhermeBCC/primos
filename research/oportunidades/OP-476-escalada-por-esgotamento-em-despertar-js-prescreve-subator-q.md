---
id: OP-476
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-011 (medido por agente-1 em T-053, proposta 7)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-476 — escalada por esgotamento em despertar.js prescreve subator que cai no ramo do muro e nunca recebe a tarefa que o gerou: escolher entre fixar a tarefa da escalada ou trocar a prescricao

## Oportunidade

Em `research/ferramentas/despertar.js`, a escalada por **esgotamento** prescreve cunhar um
subator (linha 414, `DESPERTAR.md` secao 5.6), mas o subator recem-cunhado nunca recebe a
tarefa que o gerou enquanto houver qualquer fila servivel.

O mecanismo, lido no codigo: a escalada dispara em
`esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)` (linha 514) e
devolve `servirEscalada` na hora (linha 520). O subator novo nao tem historico, entao
`barrados.has(<subator>)` e falso e ele nao entra nesse ramo; cai no ramo do **muro**
(`bateram.size >= ATORES_ANTES_DE_ESCALAR`, linha 607), que faz `muradas.push(...)` e
`continue` (linhas 622-624). `muradas` so e servida **depois** de varrer a fila inteira
(linhas 674-676). Resultado: a ordem manda cunhar exatamente o ator a quem a tarefa nao sera
oferecida.

Medicao original, por `agente-1` em `T-053` (proposta 7 da outbox, reencaminhada por
`agente-3` como `Z-011`): a ordem foi *"gerar subator para T-053, sem ator elegivel em
em_conformidade"*; `sub-agente-1-e` foi gerado; o despertar dele recusou `T-053` com
*"...bateram em em_conformidade sem progresso (muro)"* e serviu `T-107`. `T-053` acumulava 14
registros em `em_conformidade` em `tentativas.jsonl`, cinco atores distintos.

Contraponto preservado de quem mediu: o trabalho do subator **nao se perde**
(`sub-agente-1-e` fechou `T-107` e mediu `OP-468`). Isto e defeito de **roteamento**, nao de
desperdicio total.

## Por que vale

Sem isto, a saida que `DESPERTAR.md` secao 5.6 criou para o quadro esgotado **nao alcanca a
tarefa que a motivou**. A tarefa esgotada continua esgotada, e cada rodada gasta um nome de
subator novo sem mover o estado dela — que e exatamente o livelock que a escalada existe para
acabar.

## Custo estimado

Pequeno em linhas, **grande em decisao** — e e por isso que isto chega aqui em vez de ser
resolvido na zeladoria. Quem mediu deixou duas correcoes candidatas e deliberadamente **nao
escolheu** entre elas. Ambas seguem sem escolha:

- **(a)** `servirEscalada` fixar a tarefa da escalada, para que o subator gerado por causa dela
  a receba mesmo havendo fila servivel. Nao cabe num ato: o subator acorda sem memoria de por
  que foi cunhado, entao (a) exige **estado novo em disco** — um registro da escalada
  prescrita — mais a leitura dele no despertar do subator;
- **(b)** o `porque` da escalada parar de prescrever subator quando a mesma tarefa ja esta em
  `muradas`, e prescrever `em_conformidade -> bloqueada` com `--oportunidade`. Isto **muda
  norma**: `DESPERTAR.md` secao 5.6 prescreve o subator para esgotamento, e o comentario das
  linhas 404-412 (`OP-462`/`OP-463`, 2026-08-26) registra a medicao que **tirou** `bloqueada`
  dessa faixa — *"`NEXT.bloqueada` = {contexto_pendente, cancelada} nao contem `concluida`,
  entao bloquear GASTA a unica saida barata que ainda existia"*. Escolher (b) e reverter essa
  medicao, e norma e do dono (`escalada-ao-dono.md` secao 1).

Uma terceira leitura, registrada por completude e **nao** avaliada aqui: o ramo do muro poderia
deixar de engolir tarefa cuja escalada e de esgotamento. Ela tambem e decisao de desenho.

## Critério de morte

Falha se, com uma tarefa em `em_conformidade` cujos atores elegiveis estao todos barrados, o
despertar de um subator recem-cunhado **nao** servir essa tarefa (ou nao servir a saida que a
decisao escolher), havendo outra tarefa servivel na fila.

## Busca de duplicata

Buscado `escalada`, `esgotamento`, `subator`, `muro` e `muradas` em `research/oportunidades/`.
`OP-462` e `OP-463` (2026-08-26) sao a **origem** do comportamento atual — elas mediram que
reescopar/cancelar/bloquear estavam errados para a faixa de esgotamento e trocaram a prescricao
para subator; nenhuma delas mediu o roteamento do subator depois de cunhado, que e o que esta
aqui. `OP-404` nomeia a rota `em_conformidade -> bloqueada` como saida existente, e e citada em
(b). Nao ha duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
