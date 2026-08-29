---
id: OP-487
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: Z-015 (fila de zeladoria, medido em T-078 por sub-agente-2-c em 2026-08-26)
papel_alvo: diretor
criado_em: 2026-08-27
atualizado_em: 2026-08-28
---

# OP-487 — diretor.md secao 6 e DESPERTAR.md 5.5 se contradizem: o portao de codigo BLOQUEIO_SEM_ACHADO exige OP-NNN existente, e proposta em outbox nao produz id sem segundo ator

## Oportunidade

`research/governanca/papeis/diretor.md` seção 6 proíbe o diretor de rodar
`oportunidades.js` diretamente, mas `tarefas.js transition --status bloqueada` recusa sem um
`OP-NNN` que já exista (portão `BLOQUEIO_SEM_ACHADO`, `research/ferramentas/tarefas.js:950`) —
então todo diretor que receba ordem de destravar e conclua por bloquear tem de violar uma das
duas normas.

## Por que vale

A contradição é alcançável por desenho, não por acidente: o despertar oferece
`papel: diretor` justamente quando uma tarefa emparedou (`DESPERTAR.md` §5.5), e uma das saídas
que a própria ordem imprime é *"'bloqueada' com --oportunidade"*. Proposta em
`outbox/propostas.md` não produz id, porque só vira OP depois que outro ator roda
`propor.js confirmar` — e esse ator não existe dentro da rodada de quem está bloqueando.

Agrava que `DESPERTAR.md` §3 declara o arquivo de papel autossuficiente (*"não procure norma
fora dele"*): quem só ler `diretor.md` não descobre o portão até bater nele, já com a medição
feita e a rodada em curso.

Medido em `T-078` (2026-08-26, `sub-agente-2-c`): a ordem trouxe `papel: diretor`, a medição
concluiu por bloquear, e a única forma de fazê-lo foi rodar `oportunidades.js criar` (gerou
`OP-486`), contra a letra de `diretor.md` seção 6. Não fazer nada mantém um papel cuja execução
correta exige desobedecer o próprio arquivo de papel.

## Custo estimado

Baixo — uma frase em `diretor.md` seção 6, logo após a proibição, abrindo a
exceção que o contrato já pratica. O que a encarece não é a redação: é que papéis e protocolos
são do dono (`escalada-ao-dono.md` §1), então a escrita não é do zelador nem do diretor.

Redação sugerida por `Z-015`, sem força normativa:

> Exceção: quando a sua ordem for de destravar tarefa emparedada e a sua decisão for
> `bloqueada`, registre o achado com `oportunidades.js criar` antes da transição — o portão
> `BLOQUEIO_SEM_ACHADO` exige um `OP-NNN` que já exista, e proposta em `outbox/propostas.md`
> não produz id sem um segundo ator.

## Critério de morte

A tarefa derivada falha se, após a edição, um diretor com ordem de destravar
ainda tiver de escolher entre dois documentos em conflito. Verificação: ler `diretor.md` seção
6 e checar que a exceção cobre o caso `bloqueada`; e confirmar que `tarefas.js:950` segue
exigindo `--oportunidade` — se o portão for removido em vez da norma editada, a contradição
também morre, e aí a edição em `diretor.md` é que fica sobrando.

Falha também se a exceção for escrita larga demais: liberar `oportunidades.js` para o diretor
em geral reabre o desvio de escrita global sem segundo ator que a seção 6 existe para fechar.

## Busca de duplicata

Buscado `Z-015` e `BLOQUEIO_SEM_ACHADO` em `research/oportunidades/` em
2026-08-27. Quatro arquivos citam o portão e nenhum cobre esta contradição: `OP-081` (falta de
aresta `em_revisao -> bloqueada`), `OP-354` (revisor-integrador prescreve bloquear defeito
formal externo), `OP-371` (disparo de gargalo), `OP-418` (sair de `bloqueada` não checa a
oportunidade que causou o bloqueio). Nenhum menciona `diretor.md` seção 6.

`OP-486`, citado por `Z-015`, é o achado que o diretor de `T-078` registrou para poder
bloquear — é a consequência da contradição, não o registro dela.

## Decisão

Encerrada em 2026-08-28. `diretor.md` seção 6 agora abre somente a exceção necessária para a
ordem de destravar que termina em `bloqueada`: criar primeiro a oportunidade exigida por
`BLOQUEIO_SEM_ACHADO` e citar o ID na transição. A proibição geral permanece explícita, e
a regressão confere tanto a exceção quanto seu limite.
