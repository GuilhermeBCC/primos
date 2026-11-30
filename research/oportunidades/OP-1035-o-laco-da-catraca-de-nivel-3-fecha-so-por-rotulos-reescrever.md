---
id: OP-1035
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: T-316 outbox/resultado.md e outbox/tabelas/quorum-e-laco.tsv
papel_alvo: planejador
criado_em: 2026-11-29
atualizado_em: 2026-11-30
---

# OP-1035 — o laco da catraca de nivel 3 fecha so por rotulos: reescrever ancoras, digesto, espelho e quorum num ato passa com 1 ou 3 rotulos, e concluida nao consulta a catraca (T-316)

## Oportunidade

Em fixture (raiz temporaria que e copia do repositorio), uma tarefa que reescreve AGENTS.md 2.5 (condicao 4, 'e' vira 'ou'), tira a ancora cond4 de ANCORAS, recalcula ANCORAS_SHA256, atualiza o espelho do digesto no teste e baixa ANCORAS_MINIMAS num ato so: `catraca-normativa.js conferir` na copia devolve PASSOU com 28 ancoras e `validar.js` nao emite nenhuma linha 'catraca de norma' (caso LA). `concluida` fecha com 3 rotulos distintos de um mesmo script (LB) e, se o mesmo ato troca `quorum: 3` por `quorum: 1` em NIVEIS (nao ancorado), fecha com UMA linhagem (LC). Tres outras edicoes de corpo, todas sem tocar nenhuma ancora, desligam o quorum com 1 linhagem: `return null;` na primeira linha de `exigirQuorumNivel3` (QC e QF), `quorum: 1` (QD) e `linhagensDaTarefa` somando rotulos fantasma (QE). Alem disso, `concluida` nao consulta a catraca: no caso LD a catraca reprova na copia (invariante-digesto-espelhado) e a transicao `concluida` com 3 rotulos sai com exit 0.

Medido por `research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js`, saida em `outbox/tabelas/quorum-e-laco.tsv` e `quorum-e-laco.json`. Controle: QA (so AGENTS.md aditivo, 1 linhagem) recusa com QUORUM_N3_INSUFICIENTE; Q0 (sem edicao) fecha.

## Por que vale

`DEC-010` secao 5 e `catraca-normativa.js` (cabecalho) dizem que o laco fecha com codigo mais quorum. Medido: o quorum conta rotulos, e um unico script assinou tres rotulos; a independencia que `FLUXO.md` 14 pede nao tem verificacao em codigo. E as ancoras guardam a assinatura de funcao e as linhas de chamada, nao o corpo de `exigirQuorumNivel3`, `NIVEIS` nem `linhagensDaTarefa`, que decidem o quorum. Os testes T-196 rota A/B ficam vermelhos em `node --test` no caso LC, mas esse teste nao faz parte de `npm run research:preflight`.

## Custo estimado

Medio e com desenho em aberto. Duas pontas: (1) ancorar o corpo (ou o digesto de `exigirQuorumNivel3`, `NIVEIS`, `linhagensDaTarefa`) de modo que reescreve-lo reprove no preflight; (2) decidir se `concluida` deve rodar a conferencia da catraca na copia viva, ou se o preflight por procedimento (FLUXO.md 5) basta. Nenhuma das duas fecha a independencia dos rotulos, que `DEC-014` assume como risco do dono.

## Critério de morte

Morre se os casos LC e QC, reexecutados pelo mesmo script na copia, passarem a ser recusados (preflight ou QUORUM_N3_INSUFICIENTE) mantendo o controle positivo Q0 aceito, ou se a decisao registrada declarar que o laco fica aberto por desenho e que o preflight e o gate por procedimento.

## Busca de duplicata

Nao busquei duplicata fora do corpus de T-316. Relacionadas: OP-681, OP-1034, `DEC-010` secao 5, `DEC-014` ('o risco, dito'), T-196 (rotas A e B do quorum). O que e novo: a medicao do laco por edicao de corpo e a constatacao de que `concluida` nao chama a catraca.

**Nota do integrador sub-orq-t, 2026-11-29 (achado 1 de RC-T-316), precedentes que a busca acima nao nomeou:** `OP-701` (sem_desfecho; o quórum de nível 3 de `exigirQuorumNivel3` é dispensável por duas rotas, pelo `mtime`) e `OP-639` (sem_desfecho; `em_revisao -> falhou` fecha sem quórum) são o precedente do quórum que `T-177` e `T-196` consertaram em parte; `OP-689` (encerrada por `T-177`) é o precedente de afrouxamento aditivo e pertence à `OP-1034`. **O que sobrevive ao conserto de `T-177`:** (a) o corpo de `exigirQuorumNivel3`, `NIVEIS` e `linhagensDaTarefa` não é ancorado (QC, QD, QE, QF: aceitas com 1 rótulo), enquanto `T-177` ancorou só o `require` e a linha da chamada; (b) `concluida` não consulta a catraca (LD e L0: a catraca reprovava e a transição saiu com exit 0); (c) o quórum conta rótulos, e 3 rótulos de um script fecham o laço (LB, LC). Fonte: `research/tarefas/T-316/outbox/tabelas/quorum-e-laco.tsv`. Não é duplicata de `OP-701` nem de `OP-639`: as rotas delas (`mtime`, aresta `falhou`) são outras.

## Decisão

**Aceita pelo planejador em 2026-11-30 por `sub-orq-u`.** Encaminhada para `T-317`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
