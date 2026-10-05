---
id: OP-816
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-082, parecer de merito de agente-4
papel_alvo: diretor
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-816 — o ramo 4 do criterio de morte de T-082 (sha256 da previsao registrado antes da contagem) nao e testemunhado pelo git: git log --diff-filter=A mostra previsao_pares_novos.json, contagem.js, contagem_saida.txt e a secao 3 de resultado.md entrando no mesmo autocommit 9375f9da; a ordem so aparece em mtime (stat) e no relato do executor

## Oportunidade

Criterio de morte que exige "sha256 registrado antes da contagem" nao tem testemunha independente quando o arquivo de previsao, o programa de contagem e a saida da contagem entram no mesmo autocommit. Em `T-082`: `git log --diff-filter=A --format="%h %cI" -- research/tarefas/T-082/outbox/tabelas/previsao_pares_novos.json` e o mesmo comando para `codigo/contagem.js` e `tabelas/contagem_saida.txt` devolvem todos `9375f9da 2026-10-02T15:13:29-03:00`; `git show baabba76:research/tarefas/T-082/outbox/resultado.md | grep -n "^## "` mostra so as secoes 0 a 2 (a secao 3, com o digest, entra em `9375f9da`).

## Por que vale

A ordem em `T-082` so e sustentada por `stat` (mtime 15:06:54 da previsao, 15:09:49 de `contagem.js`, 15:10:10 da saida) e pelo relato do executor; mtime e editavel e relato nao e artefato. Em `T-082` o dano e contido por outro caminho: a previsao e funcao deterministica de `eprev.js` sem parametro livre, e `node codigo/eprev.js prever --pares "4,1;7,3;20,1;50,1" --k 1000000` em copia isolada regenera o mesmo `sha256` 9ec13daf... Em tarefa com parametro ajustavel essa contencao nao existe, e o ramo ficaria sem prova.

## Custo estimado

Baixo se o conserto for de rito: o executor transiciona ou grava um evento com o digest antes de escrever o programa de contagem (o evento tem `ocorrido_em` e encadeia hash), em vez de depender do instante do autocommit.

## Critério de morte

Morre se existir, no ledger de eventos de `T-082` ou em commit anterior a `9375f9da`, registro do digest 9ec13daf... anterior a `contagem_saida.txt` — nesse caso a testemunha existe e este achado nao procede.

## Busca de duplicata

`OP-800` trata do instante da fotografia de `outbox/codigo` no commit do evento (objeto vizinho: autocommit como relogio), nao do pre-registro de previsao; lida nesta rodada pelo titulo na ordem do despertar.

## Decisão

**Recusada pelo planejador em 2026-10-04 por `planejador-g1`, por duplicata: fundida em OP-307** (aceita: 'o rito obriga pre-registrar o teste operacional antes de abrir artefato e a outbox padrao nao tem superficie para carimba-lo'). O defeito e o mesmo — ordem de pre-registro sem testemunha independente do executor, com o autocommit fazendo de relogio — e o protocolo de oportunidades secao 7 manda evidencia nova na mesma linha. A medicao desta OP e a conferencia do criterio de morte (evento 000017 de T-082 posterior ao autocommit 9375f9da, portanto nao disparou) foram copiadas para OP-307 em 2026-10-04.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
