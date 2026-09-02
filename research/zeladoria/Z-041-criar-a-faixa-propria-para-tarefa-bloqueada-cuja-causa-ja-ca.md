---
id: Z-041
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Z-041 — criar a faixa propria para tarefa bloqueada cuja causa ja caiu, acima do estoque de montagem, por ordem do dono em 2026-09-01

## O que esta errado

Não é defeito: é **mudança de norma ordenada pelo dono em 2026-09-01**, registrada aqui porque o conserto toca `research/governanca/` e `research/ferramentas/`, que é o roteamento desta fila.

O que a medição mostra. A escada de `despertar.js` serve a primeira condição atendida, e `bloqueada` é a **12ª**. As condições 1 a 10 são estados de tarefa e hoje têm **21 tarefas** (10 em `contexto_pendente`, 9 em `criada`, 2 em `contexto_pronto`, 2 em `em_conformidade`). Enquanto existir uma, o degrau 12 não é alcançado:

- **16 tarefas** em `bloqueada`, mediana de espera **141 h**, a mais velha há **187 h**;
- a última saída de `bloqueada` **pelo fluxo** foi em 2026-08-31, e das **75** saídas de toda a história **66** vieram de sessões que escolhem a tarefa direto (`arquiteto` 53, `codex-root` 13) — fora da escada. Os três agentes de hora fizeram **6**;
- reabrir uma tarefa cuja OP de bloqueio já fechou custa **uma transição**, e `tarefas.js` já não a barra (`BLOQUEIO_AINDA_ABERTO` só barra OP `aberta`);
- em 2026-09-01, 5 dessas reaberturas foram feitas à mão por `auditoria-externa` justamente porque a escada não chegava lá.

Sem a faixa, o conserto de `T-146` (que ordenou o degrau 12 para servir primeiro a causa caída) fica **inerte**: ordena uma fila que ninguém abre.

## O menor conserto

**Faixa nova na posição 7**, entre `reivindicada` (6) e `contexto_pronto` (7 antigo), servindo `diretor`, para tarefa `bloqueada` cuja causa caiu (`causa.caiu === true` de `causaDoBloqueio`, que desde Z-036 exige a última OP encerrada/recusada **e** nenhuma causa anterior viva).

**Por que 7, e não outra posição.** Abaixo de 7 ela fica atrás das 21 tarefas de montagem e volta a ser inalcançável — que é o defeito. Acima de 5 ela passaria na frente de entrega esperando julgamento, que é trabalho a um passo do fim e fecha em mediana de 1,5 h. Entre os dois: depois dos quatro degraus de julgamento e das duas retomadas de lease abandonada, antes do estoque de montagem que a tarefa reaberta vai engrossar.

**Precedente do formato:** a faixa de zeladoria (`DESPERTAR.md` §4) foi criada com a mesma justificativa literal — *"uma faixa mais baixa nunca seria alcançada com dezenas de tarefas vivas"*. A diferença: aquela é acima de tudo porque termina em zero por rodada; esta não termina em zero, é só ordenação, e por isso fica abaixo dos julgamentos.

**O que NÃO muda:** o degrau das bloqueadas com causa viva continua onde estava (passa a ser o 13), com o mesmo texto; o filtro de ator (quem bloqueou não decide o próprio reescopo) e a exclusão de OP-378 valem nas duas faixas, sem duplicação de código.

Arquivos: `research/ferramentas/despertar.js` (extrair a seleção das bloqueadas para uma função e chamá-la nas duas posições), `research/governanca/FLUXO.md` (tabela da escada, com renumeração), `research/governanca/DESPERTAR.md` (contrato da ordem), mais os `.log.md` dos dois, e um teste em `research/testes/operacao.test.js`.

**Verificação:** teste com uma bloqueada de causa caída e uma tarefa em `contexto_pendente` — o despertar serve a bloqueada; com a causa viva, serve a de montagem. Os testes `OP-564`, `Z-035` e `Z-036` continuam passando (a ordenação dentro do degrau não muda). `npm test` e `validar.js` verdes. A tabela de `FLUXO.md` bate com a ordem do código, linha a linha.
