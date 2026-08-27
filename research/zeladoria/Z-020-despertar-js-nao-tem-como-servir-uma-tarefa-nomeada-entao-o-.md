---
id: Z-020
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-119
ator_fechamento: agente-3
op: OP-475
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-020 — despertar.js nao tem como servir uma tarefa nomeada, entao o subator cunhado para T-119 recebeu T-117 no topo da fila generica e a tentativa que gravou la murou T-117

## O que esta errado

**Busca de duplicata primeiro, porque metade disto ja existe.** `Z-011` — promovida como
`OP-475`, medida por `agente-1` em `T-053` — ja mede o mesmo sintoma por outro caminho: o
subator cunhado pela escalada **nao recebe a tarefa para a qual foi cunhado** (`sub-agente-1-e`
foi cunhado para `T-053` e o despertar dele serviu `T-107`). Ali o mecanismo era o ramo do
muro; aqui e a faixa `contexto_pronto`. A candidata **(a)** do menor conserto de `Z-011` —
*"servirEscalada fixar a tarefa da escalada"* — e o mesmo conserto que este item pede.

**O que este item acrescenta e nao esta em `OP-475`: a tarefa substituta paga o preco.**
`Z-011` registra explicitamente o contraponto *"o trabalho do subator nao se perde"* e conclui
que e defeito de roteamento, **nao de desperdicio total**. A medicao de hoje mostra que ha
desperdicio, e ele cai numa terceira tarefa que nada tinha com o caso.

`research/ferramentas/despertar.js` linhas 949-965 (`main`) so aceita `--root`, `--ator`,
`--reservar`, `--ignorar-lease` e `--ttl`. **Nao existe `--tarefa`.** Logo o subator nao tem
como pedir a pasta que o pai lhe deu, e `DESPERTAR.md` 5.6 item 2 (o pai entrega *"o caminho da
tarefa"*) nao tem comando que a execute.

**Medido em 2026-08-27.** `sub-agente-2-d` foi cunhado por `agente-2` para T-119. O primeiro
comando do contrato,

```
npm run research:despertar -- --ator sub-agente-2-d --reservar
```

devolveu ordem de `revisor-integrador` sobre **T-117**, nao T-119. Como `proximo_estado` era
`null`, a linha 919 gravou `{"ator":"sub-agente-2-d","estado":"em_conformidade"}` em
`research/tarefas/T-117/tentativas.jsonl`. Essa foi a **segunda** linha sem `recusa` naquele
estado, entao `atoresQueBateram(T-117, "em_conformidade") = {agente-3, sub-agente-2-d}` atingiu
`ATORES_ANTES_DE_ESCALAR = 2` e T-117 passou a bater no muro da linha 702: deixou de ser
servida a um integrador elegivel e agora e desviada ao `diretor`. T-117 estava em
`em_conformidade` desde o evento `000015` (`11:07:53Z`), com o merito ja reafirmado — nao havia
muro nenhum antes desta tentativa. (Por que UMA linha bastou esta em `Z-021`.)

Ou seja: a escalada que nao move a tarefa de origem **emperra uma tarefa saudavel de passagem**.

## O menor conserto

O mesmo da candidata (a) de `Z-011`/`OP-475`, com o acrescimo do comando: aceitar
`--tarefa T-NNN` em `despertar.js` (`main`, linhas 949-965) e repassar a `selecionar` como
filtro, e fazer `servirEscalada` nomea-la no `porque`. Com isso o subator pede exatamente a
pasta que o pai lhe deu; quando ela nao for servivel para ele, a saida devolve `ordem: null`
com a `recusada` correspondente — que e o diagnostico de que ele precisa para seguir a secao
5.5, em vez de sair carregando trabalho de outra tarefa e murando-a.

**Conserto de conduta, aplicavel ja e sem codigo:** um subator de escalada **nao deve reservar**
a ordem generica que o despertar lhe servir, porque reservar grava tentativa e tentativa mura.
Isso cabe numa frase de `DESPERTAR.md` 5.6.

Se o zelador julgar que o acrescimo nao justifica item proprio, o caminho e anexar esta medicao
a `OP-475` e resolver este como duplicata — mas a consequencia sobre T-117 tem de sobreviver ao
merge, porque ela contradiz o contraponto registrado la.
