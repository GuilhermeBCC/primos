---
id: OP-862
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-200 (parecer de merito de agente-3, 2026-10-07)
papel_alvo: diretor
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# OP-862 — copia de T-200 (ff8090b9): o juiz de merito barrado de cancelada em em_revisao cancela em dois passos pelo mesmo ator (em_revisao -> bloqueada -> cancelada, ok no congelado e na copia), porque bloqueada -> cancelada nao confere juizes de merito nem executor

## Oportunidade

Na copia de `tarefas.js` entregue por T-200 (sha256 `ff8090b9...`), o ator que abriu `em_revisao` recebe `QUORUM_INSUFICIENTE` em `em_revisao -> cancelada`, mas obtem `ok` em `em_revisao -> bloqueada --oportunidade` (real) seguido de `bloqueada -> cancelada` (dry-run), com o mesmo ator; o mesmo vale para quem fechou `em_revisao`, partindo de `em_conformidade`, e para o executor a partir de `bloqueada`. Falseavel: se, com a copia, `bloqueada -> cancelada` pelo juiz de merito ou pelo executor da tarefa devolver erro, esta OP morre.

## Por que vale

Medido por `agente-3` em 2026-10-07 com sonda propria (`node <scratchpad>/agente-3-T-200/sonda-critico.js <tmp>`; fixture isolada, congelado `0a58e4cc...` x copia `ff8090b9...`, cada celula uma chamada):

| sonda | congelado | copia |
|---|---|---|
| P0 quem abriu: `em_revisao -> cancelada`, dry-run | ok | QUORUM_INSUFICIENTE |
| P1a quem abriu: `em_revisao -> bloqueada --oportunidade`, real | ok | ok |
| P1b quem abriu: `bloqueada -> cancelada`, dry-run | ok | **ok** |
| P1c executor: `bloqueada -> cancelada`, dry-run | ok | ok |
| P2a quem fechou: `em_conformidade -> bloqueada`, real | ok | ok |
| P2b quem fechou: `bloqueada -> cancelada`, dry-run | ok | **ok** |

O terminal com quorum de um que OP-639 e OP-783 (b) mediram sobrevive em dois passos. OP-721 ja tinha medido a mesma anatomia (dois passos por `bloqueada`) para o cancelamento sem ator, e T-200 a fechou so para a identidade. A norma da a saida de `bloqueada` ao diretor (`FLUXO.md` 3-ter, citado por OP-721); o codigo nao confere quem cancela.

## Custo estimado

Pequeno em linhas: estender a mesma lista de juizes e de executores a `cancelada` quando `previous === "bloqueada"`, sem tocar `NEXT` e sem tocar a entrada em `bloqueada` (OP-081, OP-714). Exige decidir se o critico que bloqueou pode cancelar depois de o diretor nao agir; `tarefas.js` esta em `ARQUIVOS_ANCORADOS` (quorum de nivel 3).

## Critério de morte

A tarefa derivada falha se, numa raiz temporaria, o ator que abriu ou fechou `em_revisao`, ou o executor, ainda obtiver `ok` em `bloqueada -> cancelada` da mesma tarefa; ou se um ator barrado por separacao perder a saida `bloqueada` (OP-081, OP-714 vermelhos); ou se `npm test` tiver fail que a corrida de controle no mesmo commit nao tem.

## Busca de duplicata

`grep -l -E "bloqueada ?-> ?cancelada" research/oportunidades/*.md` (sem logs): OP-721 e OP-728. OP-721 (corpo lido) mede o cancelamento SEM ATOR por `bloqueada` e foi absorvida por T-200; nao trata do juiz com ator. OP-728: so o titulo foi lido (T-140 e camada 2), fora desta familia. Controle positivo: a mesma busca reencontrou OP-721, que comprovadamente contem a string.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
