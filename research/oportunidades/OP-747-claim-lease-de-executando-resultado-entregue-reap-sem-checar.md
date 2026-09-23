---
id: OP-747
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-165, lease expirou 12:58-16:58Z (EXECUCAO_CLAIM_TTL_MS=4h), agente-3 tentou renovar as 22:50 e falhou (LEASE_EXPIRED), lease.js acquire reaped e agente-2 pegou o token novo as 22:49 e entregou as 22:50 sem reexecutar (evento 000007), conferindo sha256 dos artefatos ja escritos por agente-3 em vez de recomputar
criado_em: 2026-09-16
atualizado_em: 2026-09-23
---

# OP-747 — claim lease de executando/resultado_entregue reap sem checar continuidade do ator que reivindicou: T-165 mudou de agente-3 para agente-2 sem violar guarda nenhuma

## Oportunidade

`tarefas.js` exige `--claim-token` valido para `executando -> resultado_entregue`
(`requireClaimLease`), mas a validacao so confere se o token bate com a lease ATUAL do arquivo —
nao confere se o `owner` da lease atual e o mesmo `ator` que gravou o evento `reivindicada`. Uma
lease de execucao expirada (`EXECUCAO_CLAIM_TTL_MS = 4h`) pode ser reaquirida por QUALQUER ator via
`lease.js acquire` (que faz `reapExpired` e cria token novo com `owner` novo), e esse novo dono
entrega em nome proprio sem nenhuma guarda barrar a troca. Falsificavel: se `tarefas.js` ganhar uma
checagem de continuidade (o `owner` da lease de execucao tem de casar com `atorDe(eventos,
"reivindicada")`, ou a entrega registrar explicitamente a sucessao), a proxima reaquisicao por
ator distinto sera recusada ou exigira um motivo formal — hoje ela passa silenciosa.

## Por que vale

Medido ao vivo em T-165 (2026-09-16): `agente-3` reivindicou e executou (eventos 5-6), a lease de
execucao expirou entre 12:58Z e 16:58Z (sessao ficou 6h sem transicionar por causa da duracao real
da rodada, muito acima da mediana de execucao), e as 22:49Z `agente-2` reaquiriu a MESMA lease
(`lease.js acquire`, reap automatico) e entregou `resultado_entregue` as 22:50Z (evento 7) em nome
proprio. Nao houve corrupcao de dado desta vez porque `agente-2` conferiu os `sha256` dos artefatos
de outbox contra os ja publicados em `resultado.md` antes de entregar sem reexecutar (disciplina
que o proprio agente adotou, nao que o codigo exigiu). Mas nada no `tarefas.js` teria impedido
`agente-2` de sobrescrever `outbox/resultado.md` com uma medicao PROPRIA e divergente e entregar
mesmo assim: a guarda de separacao (`julgadoresDaEntrega`) so bloqueia quem JULGOU a tarefa, nao
protege contra um segundo EXECUTOR assumindo uma execucao alheia em andamento. O que se perde ao
nao fechar isto: a proveniencia de "quem mediu o numero publicado" fica dependente da disciplina
voluntaria de quem reaquire a lease, nao de uma guarda de codigo — exatamente a categoria de
defeito que as tres recusas de `DESPERTAR.md` §1 existem para fechar, so que num eixo (continuidade
do EXECUTOR, nao do julgador) que elas nao cobrem.

## Custo estimado

Baixo-medio: uma checagem em `tarefas.js` (provavelmente em `requireClaimLease` ou no bloco de
`resultado_entregue`) comparando `claimLease.owner` contra `atorDe(current.events,
"reivindicada")`, mais decidir a politica quando divergem (recusar com um erro novo tipo
`EXECUTOR_TROCADO`, ou exigir uma flag explicita tipo `--sucessao-de-execucao` com motivo). Toca
`tarefas.js` (a maquina de estados) e possivelmente a suite de 71 testes que `RES-T-112` secao 12.1
menciona; nao toca `despertar.js` nem os papeis.

## Critério de morte

Se, ao inspecionar `requireClaimLease` e o bloco `resultado_entregue` de `tarefas.js`, a lease de
execucao ja registrar ou verificar o `owner` original (por exemplo se `reivindicada` gravar o
`ator` DENTRO do proprio arquivo de lease, nao so no evento, e alguma leitura ja comparar os dois),
a oportunidade nao procede: o mecanismo ja existe e o que aconteceu em T-165 seria then uma
falha de OUTRA guarda, nao ausencia desta. Conferido nesta oportunidade: `renderLease` (lease.js)
NAO grava vinculo com evento de tarefa nenhum, so `token`/`owner`/`criada_em`/`expira_em` — o
`owner` de uma lease reaquirida e so o novo `--owner` passado no `acquire`, sem leitura do ledger
da tarefa. Confirmado: a guarda nao existe hoje.

## Busca de duplicata

Rodei `node research/ferramentas/busca-literal.js buscar --termo "EXECUTOR_TROCADO" --em
research/oportunidades --em research/revisoes`: **2 hits, ambos nas linhas 50 e 67 deste proprio
arquivo** (o termo que eu mesmo propus acima) — zero precedente fora daqui. Rodei tambem
`--termo "reivindicada" --em research/oportunidades`, que devolveu hits (o termo e comum, usado em
varias oportunidades sobre o ciclo de tarefa em geral), mas nenhum que eu tenha lido cobrindo
especificamente reaquisicao de lease de EXECUCAO por ator diferente do que reivindicou — a maioria
trata de `montando_contexto` (posse expira em 4h, ja resolvido, ver `DESPERTAR.md` "Montagem
abandonada expira em 4 horas") ou de lease de veredito (`lease_veredito_token`). Nao rodei
`portao-precedencia.js`: nao e claim matematico, e a norma do papel de agente-cientifico secao 0.2
e sobre precedencia de claim cientifico, nao de achado de processo/ferramenta.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-695`.** As duas medem que uma lease de execução expirada é retomada por outro ator sem que nada confira se o primeiro ainda trabalha ou se o `owner` é quem reivindicou. `T-177` é o caso de `OP-695`, `T-165` o desta. `OP-695` é anterior. A conferência desta, de que `renderLease` (`lease.js`) grava só `token`, `owner`, `criada_em` e `expira_em`, fica como evidência para a tarefa derivada de `OP-695`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
