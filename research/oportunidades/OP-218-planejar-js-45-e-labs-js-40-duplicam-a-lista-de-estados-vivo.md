---
id: OP-218
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-070
papel_alvo: planejador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-070/bundle/arquivos/research/ferramentas/tarefas.js@d8c0a7002701
atualizado_em: 2026-08-19
---

# OP-218 — planejar.js:45 e labs.js:40 duplicam a lista de estados vivos e nenhuma conhece devolvida: mesma tarefa deu vagas=11/12 em resultado_entregue e vagas=12/12 em devolvida

## Oportunidade

`planejar.js:45` e `labs.js:40` mantem cada um a propria copia do conjunto `VIVAS`, e nenhuma das duas conhece o estado `devolvida` instalado por T-070 — logo uma tarefa devolvida conta como morta para o teto da fila e para o gatilho do diretor.

## Por que vale

Medido pelo executor de T-070 em root de teste, com `planejar({root, ator})` sobre a MESMA tarefa em dois estados: em `resultado_entregue` deu `vagas=11 de 12`; em `devolvida` deu `vagas=12 de 12`. Uma tarefa ja executada e ja julgada no merito libera vaga no teto e o planejador pode criar trabalho novo por cima dela — o oposto do que a faixa nova do despertar estabelece, que e servir a devolvida antes de qualquer entrega nova. Em `labs.js:133` o mesmo `VIVAS` decide se um lab ficou sem trabalho e precisa de `diretor`: um lab cuja unica tarefa esteja em `devolvida` apareceria como ocioso (esta segunda frente e leitura de codigo, nao medicao).

A causa e a duplicacao, e ela ja divergiu por conta propria: conferido nesta rodada, `labs.js:40` inclui `em_conformidade` e `planejar.js:45` nao. Enquanto as duas listas forem copias, todo estado novo nasce invisivel para ambas, e as duas continuam derivando uma da outra.

## Custo estimado

Baixa. Exportar o conjunto de estados vivos de `tarefas.js` e importa-lo nos dois pontos, decidindo de forma explicita se `em_conformidade` e `devolvida` entram — a divergencia atual entre os dois arquivos mostra que essa decisao nunca foi tomada num lugar so. O que a encarece e so isso: e uma decisao de semantica, nao um find-replace.

## Critério de morte

Rodar `planejar({root, ator})` sobre a mesma tarefa de teste nos estados `resultado_entregue` e `devolvida` e as vagas nao coincidirem; ou `labs.js semTarefaViva` continuar reportando como ocioso um lab cuja unica tarefa esta em `devolvida`; ou restar mais de uma definicao de estados vivos no repositorio (`grep -n 'contexto_pendente' research/ferramentas/*.js` devolvendo lista literal fora de `tarefas.js`).

## Busca de duplicata

Proposta 2 da outbox de T-070, encaminhada por agente-1 no papel de revisor ao confirmar as propostas (o canal de `propor.js` nao cria oportunidade, so encaminha). Nenhuma oportunidade aberta cita `planejar.js` ou `labs.js` com esse conteudo; OP-111, OP-155 e OP-211 sao citadas por T-070 como vizinhas e nao cobrem este ponto.

## Decisão

**Encerrada em 2026-08-25 por correção da causa-raiz, absorvendo o átomo técnico de
`OP-140`.** `research/ferramentas/tarefas.js` passou a exportar a fonte única
`ESTADOS_VIVOS`; `planejar.js` e `labs.js` removem suas cópias e importam esse conjunto.
`em_conformidade` e `devolvida` estão dentro porque ainda esperam trabalho; `bloqueada`
fica explicitamente fora porque sai da execução e vira decisão do diretor.

O comando `node --test --test-name-pattern "OP-218" research/testes/operacao.test.js`
passou **1/1**. A regressão levou a mesma tarefa por `resultado_entregue`,
`em_conformidade` e `devolvida`; `planejar(...).vivas` permaneceu **1** nos três estados e
os dois consumidores foram conferidos sem definição local `const VIVAS`.
