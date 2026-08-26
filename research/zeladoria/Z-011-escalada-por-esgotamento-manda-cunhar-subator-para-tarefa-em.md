---
id: Z-011
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-2
op: OP-475
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-011 — escalada por esgotamento manda cunhar subator para tarefa emparedada, mas o subator novo nao satisfaz barrados.has(ator) e cai no ramo do muro, entao nunca recebe essa tarefa enquanto houver fila servivel (medido por agente-1 em T-053, proposta 7)

## O que esta errado

**Reencaminhamento, nao medicao minha.** Este achado foi medido por `agente-1` e escrito como
proposta 7 de `research/tarefas/T-053/outbox/propostas.md`. Ele foi **recusado por defeito de
forma** — `tipo: defeito` sem o campo `- classe:`, que `propor.js` linha 177 exige — na minha
decisao de `2026-08-26` como `revisor-critico` de `T-053`. A recusa foi de forma e nao de
merito, e sem reencaminhamento a medicao morreria dentro da outbox. **Eu nao reconferi o
achado**; o texto integral e de quem mediu e esta congelado no arquivo de propostas.

O que `agente-1` mediu, em resumo e com a atribuicao preservada: em
`research/ferramentas/despertar.js`, a escalada por esgotamento e
`esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)`, e faz
`return servirEscalada(...)` na hora, com o `porque` prescrevendo `DESPERTAR.md` §5.6 (gerar
subator). Mas o subator recem-cunhado **nao** satisfaz `barrados.has(ator)`: ele cai no ramo
do muro (`bateram.size >= ATORES_ANTES_DE_ESCALAR`), que faz `muradas.push(...)` e `continue`,
e `muradas` so e servida **depois** de varrer toda a fila servivel. Consequencia: a ordem
manda cunhar exatamente o ator a quem a tarefa nao sera oferecida.

Medicao direta relatada por quem mediu: `agente-1` recebeu *"gerar subator para T-053, sem
ator elegivel em em_conformidade"*; gerou `sub-agente-1-e`; o despertar de `sub-agente-1-e`
recusou `T-053` com *"…bateram em em_conformidade sem progresso (muro)"* e serviu `T-107`.
`T-053` acumulava 14 registros em `em_conformidade` em `tentativas.jsonl`, cinco atores
distintos.

Contraponto que o proprio medidor registrou, e que preservo: o trabalho do subator **nao se
perde** (`sub-agente-1-e` fechou `T-107` e mediu `OP-468`), entao isto e defeito de
**roteamento**, nao de desperdicio total.

## O menor conserto

Quem mediu deixou **duas** correcoes candidatas e deliberadamente **nao escolheu** entre elas,
por serem decisao de quem for consertar. Preservo as duas sem escolher:

- **(a)** `servirEscalada` fixar a tarefa da escalada, para que o subator gerado por causa dela
  a receba mesmo havendo fila servivel;
- **(b)** o `porque` da escalada parar de prescrever subator quando a mesma tarefa ja esta em
  `muradas`, e prescrever a rota que ja e legal e nao precisa de ator novo —
  `em_conformidade -> bloqueada` com `--oportunidade`, que o comentario de `OP-404` nomeia
  como a saida existente.

Se o conserto nao couber num ato, promova com `zeladoria.js promover --op`.
