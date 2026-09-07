---
id: OP-564
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: auditoria externa do sistema, 2026-09-01
papel_alvo: agente-cientifico
criado_em: 2026-09-01
medido_em:
  - research/ferramentas/despertar.js@05af3c18284a
  - research/ferramentas/tarefas.js@6e957e555925
  - research/projecoes/retrospectiva-2026-09-01.md@5153623d6597
atualizado_em: 2026-09-07
---

# OP-564 — o degrau 12 do despertar serve tarefa bloqueada sem olhar se a oportunidade que a bloqueou ja fechou: 13 das 21 bloqueadas esperam OP encerrada, e 66 das 75 saidas de bloqueada foram feitas a mao

## Oportunidade

Se `despertar.js` (degrau 12, `despertar.js:950-975`) passar a (a) servir primeiro as tarefas `bloqueada` cuja oportunidade de bloqueio ja esta `encerrada` ou `recusada` e (b) dizer na ordem qual e o estado dessa oportunidade, entao o diretor da rodada deixa de reavaliar bloqueios que ja cairam e as 13 tarefas hoje presas atras de OP fechada saem de `bloqueada` pelo proprio fluxo, sem ato manual.

## Por que vale

Medido em 2026-09-01 sobre `research/tarefas/` (145 tarefas, 21 em `bloqueada`):

- **13 das 21** bloqueadas esperam uma oportunidade que ja esta `encerrada`: T-066 (OP-405), T-076 (OP-101), T-077 (OP-383), T-092 (OP-406), T-100 (OP-444), T-104 (OP-378, encerrada em 2026-08-26), T-106 (OP-452, 2026-08-30), T-112 (OP-448, 2026-08-26), T-124 (OP-523), T-126 (OP-556), T-128 (OP-530), T-135 (OP-553), T-138 (OP-554). T-077 esta parada ha 183 h; T-104 e T-112 esperam ha 6 dias uma OP que ja fechou.
- **66 das 75** saidas historicas de `bloqueada` (`estado_anterior: bloqueada` nos eventos) foram feitas por atores manuais: `arquiteto` 53, `codex-root` 13. Os agentes da rotina fizeram 6 (agente-1: 2, agente-3: 1, agente-7: 3). Entradas em `bloqueada` pelos agentes: 55. O fluxo bloqueia sozinho e so destrava com mao humana.
- A retrospectiva de 2026-09-01 (`research/projecoes/retrospectiva-2026-09-01.md`) ja aponta `bloqueada` como o gargalo: **3508 h acumuladas em 91 passagens**, media recente de 118,6 h.

Por que o degrau 12 nao resolve hoje, lido no codigo (`despertar.js:950-975`): o filtro so exclui OP-378 e o ator que produziu o bloqueio; depois serve `bloqueadas[0]` — a primeira da lista, sempre a mesma enquanto ninguem a mover — com o titulo generico "decompor ou reescopar", sem dizer se a causa ainda existe. Como o degrau 12 vem depois de onze degraus que os tres agentes por hora raramente esvaziam (o despertar de teste em 2026-09-01 19:5x serviu `T-123` no degrau 3), a ordem quase nunca chega; e quando chega, pede julgamento de reescopo para um bloqueio que ja caiu.

O que se perde sem isso: 13 tarefas — 8 delas de classe `pesquisa` — ficam paradas ate a proxima sessao manual do dono, e o gargalo medido pela propria retrospectiva continua sendo alimentado pelo fluxo.

**Relacao com OP-418 (encerrada em 2026-08-25):** OP-418 fechou a direcao oposta — `tarefas.js` recusa sair de `bloqueada` enquanto a OP esta aberta (`BLOQUEIO_AINDA_ABERTO`). Ficou faltando a direcao "a OP fechou e ninguem e avisado". Por isso a classe e `residuo-de-conserto`.

## Custo estimado

Pequeno: uma funcao em `despertar.js` (ler o estado da OP do ultimo bloqueio, ja localizada por `ultimoBloqueio`), ordenar as bloqueadas por "OP fechada primeiro, depois mais antiga", e acrescentar `oportunidade` e `estado_da_oportunidade` ao `porque`/campos da ordem; um teste de regressao em `research/testes/operacao.test.js` com duas tarefas bloqueadas (OP aberta e OP encerrada) conferindo qual e servida e o que a ordem diz. O que a torna cara e so o rito: bundle, parecer de merito e conformidade, como toda mudanca em ferramenta do fluxo. **Fora de escopo, e declarado:** mudar a POSICAO do degrau 12 na escada e norma (`FLUXO.md`), nao ferramenta — se o planejador entender que a ordenacao nao basta, isso e outra oportunidade.

## Critério de morte

A tarefa derivada FALHA se qualquer um destes ocorrer: (a) com duas tarefas `bloqueada`, uma por OP `aberta` e outra por OP `encerrada`, o despertar servir a de OP aberta primeiro; (b) a ordem servida nao carregar o id e o estado da oportunidade do bloqueio; (c) uma tarefa bloqueada por OP-378 passar a ser servida (a exclusao existente tem de sobreviver); (d) `npm test` ou `validar.js` regredirem; (e) o filtro de ator (quem bloqueou nao decide o proprio reescopo) deixar de valer.

## Busca de duplicata

Buscado em `research/oportunidades/` por `bloqueada` junto com `encerrada|diretor|degrau|condicao 12`. Encontradas 12 OPs vizinhas; nenhuma cobre este achado. As mais proximas: **OP-418** (a OP aberta prende a saida de bloqueada — direcao oposta, encerrada); OP-081 (aresta em_revisao -> bloqueada); OP-358 (degrau de veredito sem reserva); OP-404 (atores esgotados em em_conformidade). Em `research/zeladoria/`: nada sobre o degrau 12.

## Decisão

**Aceita pelo planejador em 2026-09-01.** Encaminhada para `T-146`.

Decidida por `sub-auditoria-planejador`. Criterio: as seis perguntas do papel — criterios vivos (os ramos a-e do criterio de morte sao decidiveis por um teste de regressao com duas tarefas `bloqueada` sinteticas), criterio de morte presente, artefato existe (`despertar.js`), sem duplicata (OP-418 e a direcao oposta e esta encerrada; nenhuma outra OP nem tarefa cita o degrau 12), menor conserto nomeado (ordenar as bloqueadas por OP fechada primeiro e carregar `oportunidade` e `estado_da_oportunidade` na ordem), cabe num ciclo.

Contestacao medida em 2026-09-01 antes de aceitar: (1) `tarefas.js list --root research/tarefas` devolve **21** tarefas em `bloqueada` — bate. (2) Lendo em cada uma o ultimo evento com `estado_destino: bloqueada` (a mesma definicao de `ultimoBloqueio`, `despertar.js:556`) e o `estado:` da OP citada nele: **14 das 21** esperam OP `encerrada`, nao 13. A lista da OP erra a atribuicao de quatro — T-076 esta atras de OP-420 (nao OP-101), T-092 de OP-442 (nao OP-406), T-104 de OP-434 (nao OP-378), e T-106 esta atras de OP-375, que esta `aceita`, e nao de OP-452 — e omite T-078 (OP-486, encerrada) e T-082 (OP-422, encerrada). O sentido e a magnitude do achado sobrevivem: dois tercos das bloqueadas esperam um bloqueio que ja caiu. (3) `despertar.js:950-975` confere linha a linha: o filtro so exclui OP-378 e o ator do bloqueio, serve `bloqueadas[0]`, titulo generico "decompor ou reescopar", sem id nem estado da OP na ordem. A triagem de `planejar.js` recusava a OP por evidencia movida em `despertar.js` desde a medicao; o trecho foi relido e a medicao recertificada com `oportunidades.js gravar-medicao`.

Contrato de `T-146`: prioridade 0, classe `plataforma`, papel `agente-cientifico`. Escopo: SO `research/ferramentas/despertar.js` e um teste de regressao em `research/testes/operacao.test.js`. FORA de escopo, e declarado: mudar a posicao do degrau 12 na escada (`research/governanca/FLUXO.md`) — isso e norma, nao ferramenta; se a ordenacao nao bastar, e outra oportunidade. O criterio de morte da OP (ramos a-e) foi herdado intacto porque mede exatamente o escopo da tarefa (o conserto), nao so a medicao.

Nota de registro: este texto foi gravado antes de `planejar.js` criar `T-146`, e `marcarEmTarefa` descartou tudo o que havia abaixo do titulo `## Decisão` ao inserir a linha acima (historico #3 registra a primeira gravacao); regravado a mao em seguida.
