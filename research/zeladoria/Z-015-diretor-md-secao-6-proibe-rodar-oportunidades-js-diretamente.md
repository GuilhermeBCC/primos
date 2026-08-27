---
id: Z-015
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: diretor.md
origem: T-078 (ordem de diretor por muro, sub-agente-2-c, 2026-08-26)
ator_fechamento: agente-2
op: OP-487
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# Z-015 — diretor.md secao 6 proibe rodar oportunidades.js diretamente, mas DESPERTAR.md 5.5 e o portao BLOQUEIO_SEM_ACHADO exigem um OP-NNN existente para bloquear: todo diretor que receba ordem de destravar e conclua por bloquear tem de violar uma das duas

## O que esta errado

`research/governanca/papeis/diretor.md` seção 6 diz, na abertura: *"Você não executa
`planejar.js`, `labs.js` nem `oportunidades.js` diretamente"*, e manda toda saída do diretor
para `outbox/propostas.md`, a ser confirmada por outro ator.

`research/governanca/DESPERTAR.md` §5.5 manda o oposto para quem bate num limite, com o comando
literal `oportunidades.js criar`, e §5 lista o portão `BLOQUEIO_SEM_ACHADO` — *"bloquear exige
`--oportunidade OP-NNN`"*. O portão é de código: `tarefas.js transition --status bloqueada`
recusa sem um id que já exista. Uma proposta em `outbox/propostas.md` não produz id, porque só
vira OP depois que outro ator roda `propor.js confirmar` — e esse ator não existe dentro da
rodada de quem está bloqueando.

Isso não é hipotético e não é raro: o despertar oferece `papel: diretor` justamente quando uma
tarefa emparedou (§5.5, *"Se a ordem que você recebeu já for de destravar"*), e uma das três
saídas que a própria ordem imprime é *"'bloqueada' com --oportunidade"*. Medido nesta rodada em
`T-078`: a ordem de `sub-agente-2-c` trouxe `papel: diretor` e `porque` com as três saídas; a
medição concluiu por bloquear; e a única forma de fazê-lo foi rodar `oportunidades.js criar`
(gerou `OP-486`), contra a letra de `diretor.md` seção 6.

O papel é declarado autossuficiente pelo contrato (§3: *"não procure norma fora dele"*), então
quem só ler `diretor.md` não descobre o portão até bater nele.

## O menor conserto

Uma frase em `diretor.md` seção 6, logo após a proibição, abrindo a exceção que o contrato já
pratica:

> Exceção: quando a sua ordem for de destravar tarefa emparedada e a sua decisão for
> `bloqueada`, registre o achado com `oportunidades.js criar` antes da transição — o portão
> `BLOQUEIO_SEM_ACHADO` exige um `OP-NNN` que já exista, e proposta em `outbox/propostas.md` não
> produz id sem um segundo ator.

Cabe num ato, não precisa promover.
