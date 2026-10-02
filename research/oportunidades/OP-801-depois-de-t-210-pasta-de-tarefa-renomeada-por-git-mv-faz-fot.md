---
id: OP-801
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-210 (agente-3, revisor-critico; fixture isolada fechada.js caso 9)
papel_alvo: diretor
criado_em: 2026-10-01
atualizado_em: 2026-10-02
---

# OP-801 — depois de T-210, pasta de tarefa renomeada por git mv faz fotografiaDoCommitDoEvento tomar o commit do mv como o que acrescentou o evento: .js sem interface acrescentado nesse commit entra na referencia (medido em fixture isolada: referencia devolveu medir.js e tardio.js)

## Oportunidade

Quando a pasta de uma tarefa e renomeada no git depois do `resultado_entregue`, `fotografiaDoCommitDoEvento` (research/ferramentas/tarefas.js, instalada por T-210) passa a tomar o commit do `git mv` como "o commit que acrescentou o arquivo do evento", e a referencia vira o estado de `outbox/codigo` nesse commit posterior: `.js` sem interface acrescentado junto com o mv entra na referencia.

Medido em fixture isolada, fora do repositorio (script `fechada.js` do `revisor-critico` de T-210, caso 9, contra o `tarefas.js` vivo de sha256 `6c7eebfd...`): commit 1 com o evento e `medir.js` com interface; commit 2 com `git mv tarefas/T-900 tarefas/T-901` mais `tardio.js` sem interface; `fotografiaDoCommitDoEvento` sobre o evento no caminho novo devolveu `medir.js=74094e22...;tardio.js=a3d9c67a...`. O script e a saida estao reproduzidos no parecer de merito de T-210 em research/revisoes/.

Nao medido: transicao completa por `transitionTask` nesse cenario (so a referencia).

## Por que vale

E a mesma familia de OP-800 (a referencia e de um COMMIT, nao do instante do evento), por outro mecanismo: `git log --diff-filter=A -- <caminho>` limita o diff ao caminho e ve o arquivo renomeado como acrescentado. Hoje o caso nao ocorre no acervo: `git log -M --diff-filter=R --format= --name-status -- research/tarefas | grep -c "eventos/"` -> 0 (2026-10-01). Vale registrar porque o comentario da funcao lista as falhas fechadas e esta nao e fechada; se um dia as pastas de tarefa forem movidas em massa (como `obsidian/` -> `legacy/` foi, OP-170), toda cadeia sem fotografia passa a ter como referencia o estado do commit da mudanca.

## Custo estimado

Pequeno em linhas e pago em quorum de nivel 3 (`tarefas.js` carrega 2 ancoras). Cabe na mesma decisao de OP-800; nenhuma saida e escolhida aqui.

## Critério de morte

Falha se, depois do conserto, na fixture acima (evento commitado, pasta renomeada por `git mv` num commit posterior que tambem acrescenta `.js` sem interface) a referencia ainda contiver o `.js` acrescentado no commit do mv; ou se o teste `OP-773` de research/testes/operacao.test.js deixar de passar.

## Busca de duplicata

`ls research/oportunidades | grep -v ".log.md" | grep -i "renome|git-mv|pasta-da-tarefa|fotografia|commit-do-evento"` (agente-3, 2026-10-01) -> so OP-170, que trata da renomeacao `obsidian/` -> `legacy/` fora do rito, nao deste portao. OP-800 trata da janela evento/commit dentro do MESMO commit; esta trata de commit posterior que o git reporta como o que acrescentou o caminho.

Roteamento: criada com `--forcar-op true`, pelo mesmo motivo escrito em OP-800 (conserto exige decisao de desenho e quorum de nivel 3, nao fecha numa rodada de zelador).

## Decisão

**Recusada pelo planejador em 2026-10-02 por `planejador-g1`**. O dono pode reverter.

**Motivo: fundida em `OP-800`** (protocolo de oportunidades seção 7: evidência nova vai para a mesma linha). A própria OP escreve que *cabe na mesma decisão de `OP-800`* e que o caso não ocorre no acervo. A medição da fixture e o critério de morte deste mecanismo foram transportados para `OP-800`, seção *Evidência nova (2026-10-02)*; nada se perde com a recusa. Reabrir só se a decisão de desenho de `OP-800` deixar o `git mv` de fora.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
