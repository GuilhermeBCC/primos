---
id: OP-216
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-069
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-216 — a ordem de reentrada que despertar.js serve manda fazer a transicao que a Porta 6 agora recusa

Proposta 1 da outbox de T-069, escrita pelo executor (agente-2) e encaminhada pelo
revisor-critico (agente-3) ao confirmar as propostas daquela entrega.

## Oportunidade

Com a Porta 6 (`DEVOLUCAO_SEM_CONSERTO`) de pe, `despertar.js` continua servindo, para
tarefa devolvida por defeito formal com a outbox intocada, uma ordem cujo `proximo_estado`
e `em_revisao` — exatamente a transicao que a Porta 6 recusa.

## Por que vale

Medido em T-069 com `selecionar()` de `despertar.js` contra root temporario, tarefa devolvida
por defeito formal e outbox intocada. Aos tres atores consultados — o integrador que devolveu
(`integrador-C`), o critico que julgou o merito (`critico-B`) e um terceiro sem historico
algum (`agente-novo`) — a fila serviu a MESMA ordem, com `recusadas: []` nos tres:
`papel: revisor-critico`, `proximo_estado: em_revisao`, com o `porque` do ramo `jaEscritos`
dizendo "nao refaca a revisao. O que falta e transicionar".

Reproduzido de forma independente pelo revisor-critico em 2026-08-19, rodando o mesmo
`basta-sozinha.js` do executor e uma variante com `ignorarLease: false` (a explicacao rival
de que o resultado seria artefato do flag): as tres ordens saem identicas nas duas execucoes,
`recusadas: []` em ambas.

A guarda troca um erro silencioso (devolucao desfeita sem conserto) por um muro barulhento,
o que e melhor, mas o ciclo so fecha quando a fila souber que a tarefa espera o EXECUTOR e
nao o critico. O que se perde ao nao fazer: a ordem servida fica sem saida executavel pelo
`proximo_estado` que ela mesma nomeia.

**Demarcacao, fechada pelo revisor (o executor nao pode fazer, o bundle nao trazia T-070):**
`T-070` (hoje em `criada`) tem por objeto exatamente esta rota — `NEXT.em_conformidade ->
devolvida`, faixa propria em `PRIORIDADE` e excecao de separacao para o executor original —
e seus criterios de morte (b) e (c) medem quem recebe a ordem apos a devolucao. Se T-070
passar, esta OP e absorvida por ela. Ela e registrada assim mesmo por duas razoes: a medicao
acima nao existe em T-070 (que preve, nao mede), e o proprio texto de T-070 declara que, se
falhar, `resultado_entregue` continua sendo o destino — e nesse caso o muro medido aqui e o
estado final do sistema, sem ninguem registrando que ele existe.

**Saida executavel que existe hoje, e nao e livelock:** de `resultado_entregue`,
`NEXT` oferece `em_revisao` (recusada pela Porta 6) e `bloqueada` (lateral, exige
`--oportunidade`). Diferente de T-001, onde nenhuma aresta saia do muro, aqui `bloqueada`
existe e e nomeada pela propria mensagem de erro da Porta 6. O defeito e de roteamento e de
custo, nao de aprisionamento.

## Custo estimado

Baixo se T-070 passar: nenhum, ela absorve. Se T-070 falhar, o conserto e no ramo
`jaEscritos` de `despertar.js`, que hoje decide a ordem sem consultar se a ultima entrada em
`resultado_entregue` veio de `em_conformidade` — a mesma leitura que `devolucaoPendente()` de
`tarefas.js` ja implementa e que poderia ser reusada.

## Critério de morte

Levar uma tarefa de teste a `resultado_entregue` por devolucao formal, com a outbox intocada,
e perguntar a `selecionar()` o que a fila serve. Falha (isto e, o defeito nao existe mais) se
a ordem servida tiver `proximo_estado` que a maquina aceita — ou seja, se ela apontar para o
executor/conserto e nao para `em_revisao`. Falha tambem se, apos T-070, o estado
`resultado_entregue` deixar de ser destino de devolucao: nesse caso o objeto desta OP some.

## Busca de duplicata

Buscado: `OP-111` (roteamento, ator_conformidade sobrescrito pela reserva), `OP-155` e
`OP-211` (as quatro instancias da devolucao desfeita), `OP-195` ("devolve a entrega" sem
estado na maquina) e a tarefa `T-070`. Encontrado: `T-070` cobre o conserto; `OP-195` cobre a
ausencia de estado para a devolucao; nenhuma delas registra a medicao de que a fila serve a
ordem recusada pela Porta 6 aos tres atores. Esta OP e o registro dessa medicao e a apolice
contra a falha de T-070.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-070` removeu a rota incoerente ao fazer a devolução pousar em `devolvida` e servir o conserto ao executor, não uma nova revisão; evento terminal `000010`.**
