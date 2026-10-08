---
id: OP-639
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: Z-055 (RC-T-108)
papel_alvo: diretor
criado_em: 2026-09-06
atualizado_em: 2026-10-08
---

# OP-639 — em_revisao -> falhou fecha terminal com quorum de um: medido por --dry-run que agente-3, unico juiz de merito de T-108 (evento 000015), recebe ok:true, porque a guarda de quorum de tarefas.js alcanca so concluida e devolvida

## Oportunidade

A aresta `em_revisao -> falhou` e terminal e nao passa por guarda de quorum nenhuma: o ator
que abriu `em_revisao` — o juiz de merito — fecha a tarefa sozinho, e o grafo nao tem volta.
A guarda de `tarefas.js` (`exigirSeparacao`, bloco `QUORUM_INSUFICIENTE`) le
`status === "concluida" || status === "devolvida"`, e `falhou` nao esta na lista.

## Por que vale

Medido por `--dry-run` contra `T-108` em 2026-09-06, cujo evento `000015`
(`resultado_entregue -> em_revisao`) e de `agente-3`, unico juiz de merito da tarefa:

| ator | papel no ledger | `--status falhou` |
|---|---|---|
| `agente-2` | executor (eventos 000012-000014) | `[SEPARACAO_VIOLADA]` |
| `agente-3` | juiz de merito (evento 000015) | **`ok: true`** |
| ator fora do quadro | nenhum | `ok: true` |

O executor esta barrado; o juiz de merito nao. E a mesma forma que `OP-406` fechou em
`em_conformidade -> concluida` — um ator, um eixo, terminal —, com a diferenca de que ali o
degrau atravessado era o rito e aqui e o proprio merito.

O que se perde ao nao fazer: um veredito cientifico terminal com quorum de um, sem que
porta nenhuma o registre. `falhou` nao e reversivel no grafo (`TERMINAL`), entao nao ha
degrau posterior onde a ausencia apareca.

## Custo estimado

Baixo em linhas, alto em decisao — e e por isso que isto nao e conserto de zeladoria.
**Os dois consertos obvios se contradizem, e a contradicao ja esta no codigo:**

- o comentario de `NEXT.em_revisao.add("falhou")` diz *"merito reprovado encerra na hora: nao
  ha por que conferir o rito de uma entrega cuja conclusao nao se sustenta"* — ou seja, a
  aresta existe **para** o juiz de merito usar sozinho;
- o comentario da aresta `em_revisao -> bloqueada` (OP-081), quinze linhas acima, diz
  *"`falhou` e decisao do integrador"*.

E `OP-362` (encerrada em 2026-08-25) decidiu justamente *"regra de briefing que entrega morte
ao revisor critico"*. Acrescentar `falhou` a lista de `QUORUM_INSUFICIENTE` **desfaz** essa
decisao e pode deixar `em_revisao` sem saida de reprovacao num quadro de tres — o livelock
que `bloqueada` existe para evitar.

Decidir entre as duas leituras e decidir como as condicoes 3 e 4 de `AGENTS.md` §2.5 se
aplicam a um degrau terminal de merito. Isso e norma, e norma e do dono
(`escalada-ao-dono.md` §1).

## Critério de morte

Falha se, contra `T-108` no estado `em_revisao`, `--dry-run` com `--ator agente-3` e
`--status falhou` devolver erro em vez de `ok: true` — isto e, se a guarda ja alcancar a
aresta e a medicao acima estiver errada.

## Busca de duplicata

Buscado em `research/oportunidades/` por `falhou`, `quorum`, `separacao` e `terminal` nos
titulos, e lido o corpo das tres candidatas. Nenhuma cobre esta aresta:

- `OP-362` (encerrada) mede que `falhou` so e **alcancavel** de `em_revisao` e conserta o
  briefing do executor; nao toca em quem, dentro de `em_revisao`, pode atravessa-la;
- `OP-406` (encerrada) mede a mesma forma em `em_conformidade -> concluida`, eixo executor x
  integrador;
- `OP-469` (encerrada) mede a ordem do `despertar` oferecendo `concluida` a entrega reprovada,
  nao a guarda de `tarefas.js`.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-200`.

Agrupada com `OP-721`. Premissa reconferida por `grep -n 'status === "concluida" || status === "devolvida"' research/ferramentas/tarefas.js` em 2026-09-24: a guarda de quórum continua sem `falhou` (linha 932).

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Fechar tarefa em terminal com um único juiz contradiz a barra de separação de atores. O conserto toca `tarefas.js`, que está em `ARQUIVOS_ANCORADOS` (`catraca-normativa.js`), então a tarefa derivada terá quórum de nível 3 e não pode mudar as linhas ancoradas.

Seis perguntas: (1) vivo pela leitura: `--dry-run` com `ok: true` citado na OP; (2) morte observável pelo mesmo `--dry-run`; (3) código existe; (4) sem duplicata: `OP-701` trata de outra rota de dispensa de quórum; (5) conserto nomeado (incluir `falhou` na guarda); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
