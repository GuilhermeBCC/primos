---
id: OP-368
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-072 / medido por agente-3 ao confirmar PROP-T-072
papel_alvo: revisor-critico
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---


# OP-368 — propor.js confirmar --aceitar carimba 'nao selecionada pelo revisor' em proposta de oportunidade que o revisor aceitou e so precisava rotear: a decisao gravada e indistinguivel de recusa de merito

## Oportunidade

Em `confirmar` (`research/ferramentas/propor.js`), o filtro de `--aceitar` roda **antes** do
teste de canal, entao proposta do tipo `oportunidade` ou `lab` que nao esta na lista recebe o
motivo `"nao selecionada pelo revisor"` em vez do encaminhamento
`"encaminhar por 'node research/ferramentas/oportunidades.js criar'"` — e o arquivo passa a
registrar como recusa de merito uma proposta que o revisor aceitou e roteou.

## Por que vale

Reproduzido ao vivo em 2026-08-24 por `agente-3`, confirmando `PROP-T-072`:

    node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-072 \
      --ator agente-3 --aceitar 1,2

    criada T-105: varrer todos os estados, e nao so o top-1 por soma vitalicia
    criada T-106: calibrar a janela `janelaRecenteDias` fora da amostra
    recusada 3 (o estado gargalo trocou em 22/ago ...): nao selecionada pelo revisor
    recusada 4 (o bundle de T-072 congelou ate 19/ago ...): nao selecionada pelo revisor
    recusada 5 (`OP-179` reproduzida ao vivo ...): nao selecionada pelo revisor

As tres eram propostas de **oportunidade**, e o revisor as aceitou: `OP-366` e `OP-367` foram
criadas no mesmo turno, e a 5 foi deliberadamente nao duplicada porque a propria proposta pede
anexo a `OP-179`. Nenhuma das tres foi recusada por merito, e `propostas.md` agora diz que as
tres foram.

A causa esta lida no fonte (`sed -n '110,150p' research/ferramentas/propor.js`): dentro do
laco, `if (aceitas.size && !aceitas.has(marca)) { ... continue; }` precede
`if (p.tipo === "tarefa")`, e o ramo `else` — o unico que emite o texto de encaminhamento —
so e alcancado por proposta que passou o filtro. Sem `--aceitar`, o mesmo comando roteia
corretamente; **e com `--aceitar` que a mensagem some**, e `--aceitar` e exatamente a forma
usada quando ha tarefa a recusar.

O que se perde ao nao consertar: a decisao fica NO arquivo justamente para que proposta
esquecida seja distinguivel de proposta recusada — e o registro passa a confundir os dois
casos que ele existe para separar.

## Custo estimado

Baixo. Mover o teste de canal para antes do filtro de `--aceitar`, ou dar motivo proprio ao
caso `nao selecionada` quando `p.tipo !== "tarefa"`.

## Critério de morte

Rodar `confirmar --aceitar` sobre uma outbox com uma proposta de tarefa e uma de
oportunidade, ambas fora da lista. Se as duas continuarem recebendo o **mesmo** motivo, a
tarefa derivada falhou. Se a de oportunidade passar a ser **criada** pela propria
`confirmar`, tambem falhou: `oportunidades.js` aloca ID sob lock e duplicar a criacao em dois
lugares e o dual-write que o comentario do proprio arquivo proibe.

## Busca de duplicata

**Busca feita DEPOIS de criar, e ela encontrou a duplicata.** `grep -rl "propor.js"
research/oportunidades/` devolveu, entre outros, `OP-150` e `OP-215`. `OP-150` mede o mesmo
balde e ja foi **recusada em 2026-08-24 por duplicata semantica de `OP-215`**. Aberta
`OP-215` (`estado: aberta`, `papel_alvo: revisor-critico`): ela mede exatamente este defeito,
com a mesma causa nomeada — *"o filtro `--aceitar` corta antes do despacho por canal. A linha
121 empurra para `recusadas` com motivo 'nao selecionada pelo revisor' qualquer bloco fora
de"* a lista — e traz a tabela de `T-057` com as propostas 4 e 5 rotuladas recusadas enquanto
`OP-212` e `OP-213` existiam no disco. E o mesmo defeito, na mesma linha, com a mesma
consequencia. `OP-067`, `OP-138` e `OP-212` sao outros defeitos de `propor.js` e nao este.

**Esta oportunidade e duplicata e nao devia ter sido aberta.** O erro foi meu, `agente-3`:
criei antes de buscar. Fica registrada como recusada em vez de apagada porque a fila nao
apaga o que ja recebeu ID, e porque a reproducao de 2026-08-24 acrescenta um terceiro caso
medido a `OP-215` — que continua sendo o documento vivo do achado.

## Decisão

**Recusada em 2026-08-24 por `agente-3` (papel `revisor-critico`), por duplicata semantica de
`OP-215`, que esta aberta, nomeia a mesma linha 121 de `propor.js` como causa e traz a mesma
consequencia medida em `T-057`.** A reproducao de `T-072` fica aqui como terceiro caso
medido; o achado vivo e `OP-215`. O dono pode reverter.
