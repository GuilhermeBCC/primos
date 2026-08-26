---
id: OP-356
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-040, montagem de 2026-08-24: tarefa.md papel e objetivo comparados com montador-contexto.md secoes 3, 6 e 7
papel_alvo: diretor
criado_em: 2026-08-24
atualizado_em: 2026-08-25
---

# OP-356 — reescopo de T-040 exige executor para editar a outbox, mas tarefa.md conserva papel montador-contexto, que proibe executar e editar artefato cientifico

## Oportunidade

O reescopo do evento `000013` declara que T-040 voltou a fila para um **executor** aplicar
tres edicoes na outbox, mas `tarefa.md` conserva `papel: montador-contexto`. O despertar de
2026-08-24 serviu por isso a ordem como `montador-contexto`; esse papel declara que nao
executa e proibe editar artefato cientifico. Montar o bundle sem corrigir o papel apenas
encaminharia a mesma incompatibilidade ao proximo degrau.

Medido por:

    Get-Content -Raw research/tarefas/T-040/tarefa.md
    Get-Content -Raw research/tarefas/T-040/eventos/000013-tarefa-transicao.md
    Get-Content -Raw research/governanca/papeis/montador-contexto.md

Os tres textos concordam no objeto e divergem no ator autorizado: o evento pede executor,
o objetivo pede edicao da outbox, e o papel selecionado proibe essa execucao.

## Por que vale

Corrigir o metadado de papel permite que as tres edicoes ja delimitadas sejam feitas sem
violar separacao de funcoes. Sem o conserto, ha duas saidas ruins: o montador edita fora da
sua autoridade, ou monta um bundle cujo proprio executor continua sem autoridade para
cumprir o objetivo. Em ambos os casos o desbloqueio decidido no evento `000013` nao produz
trabalho executavel.

## Custo estimado

Baixo: corrigir o papel operacional do reescopo e conferir que o despertar seguinte oferece
T-040 ao papel executor pretendido. O custo sobe apenas se a cadeia exigir uma transicao de
reescopo adicional para preservar o hash dos eventos; essa decisao pertence ao diretor.

## Critério de morte

O conserto falha se, depois da decisao, `tarefa.md` ainda selecionar `montador-contexto` para
o objetivo de editar a outbox, ou se `research:despertar` continuar oferecendo a rodada de
execucao de T-040 a um papel cujo contrato proiba as tres edicoes.

## Busca de duplicata

Comando executado:

    rg -n -i 'T-040.*papel|papel.*T-040|reescop.*montador-contexto|montador-contexto.*editar|conserto.*executor.*T-040' research/oportunidades research/revisoes --glob '*.md'

O unico acerto foi `OP-111`, que mede a reentrada antiga de T-040 em `resultado_entregue`
como `revisor-critico`. Ela motivou o reescopo, mas nao mede o defeito novo do metadado
`papel: montador-contexto` preservado depois dele. Portanto OP-356 nao duplica OP-111.

## Decisão

**Encerrada em 2026-08-25 por absorção no reescopo de `T-040`.** O comando
`Get-Content research/tarefas/T-040/tarefa.md` mediu `papel: agente-cientifico`. A leitura
dos eventos `000019` a `000021` registra, respectivamente, a reivindicação por `agente-1`,
a execução das três edições e a entrega do resultado. Portanto, a incompatibilidade de
autoridade que esta OP media não sobrevive: o despertar alcançou o executor autorizado e o
objeto foi executado.

Nenhum evento, bundle ou artefato da tarefa foi reescrito nesta decisão; apenas o estado da
oportunidade foi reconciliado com o resultado operacional já registrado.
