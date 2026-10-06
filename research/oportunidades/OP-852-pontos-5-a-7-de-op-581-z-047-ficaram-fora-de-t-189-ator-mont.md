---
id: OP-852
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-189
papel_alvo: diretor
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-852 — pontos 5 a 7 de OP-581/Z-047 ficaram fora de T-189 (ator_montagem_em_curso sem efeito em pareceresQueTravam, minimo de 30 caracteres do --motivo nao documentado, pontas soltas de FLUXO.md e DESPERTAR.md, linha 13 da tabela sem freio)

## Oportunidade

OP-581 lista oito pontos (corpo em `research/zeladoria/Z-047-...`); T-189 cobre os achados 1 a 4 (objetivo (a)-(d)) e deixa de fora: (5) `ator_montagem_em_curso`, que lendo `tarefas.js` so e preenchido em `montando_contexto` e portanto nao tem efeito no filtro de executores de `pareceresQueTravam` (tarefa sempre `bloqueada`); (6) o minimo de 30 caracteres do `--motivo` de `revisao-critica.js` sem documentacao; (7) as pontas soltas de `FLUXO.md` e `DESPERTAR.md` — entre elas a frase de `FLUXO.md` (secao da faixa 8) 'continua servivel no degrau 13', que o proprio conserto de T-189 mostra falsa, e a ausencia de qualquer mencao ao freio novo do degrau 13. `grep -lE "ator_montagem_em_curso|30 caracteres" research/tarefas/*/tarefa.md` devolve so T-189, que os declara fora do escopo.

## Por que vale

Instalado o conserto, a norma passa a descrever uma escada que nao existe mais (degrau 13 sem freio, faixa 8 cedendo para o 13). OP-581 esta `sem_desfecho` e T-147 `concluida`: sem esta OP os tres pontos nao tem portador.

## Custo estimado

Uma rodada de executor para (5) e (6); (7) e norma e passa pelo rito de mudanca de norma (OP-581 diz que o ponto 7 exige o dono por `escalada-ao-dono.md` §1).

## Critério de morte

Morre se, depois da instalacao de T-189, `FLUXO.md` e `DESPERTAR.md` ja descreverem o freio do degrau 13 e a recusa da faixa 8 sem a frase 'continua servivel no degrau 13', e se `ator_montagem_em_curso` tiver efeito medido em `pareceresQueTravam` (um teste que falhe sem ele).

## Busca de duplicata

`grep -lE "ator_montagem_em_curso|30 caracteres" research/oportunidades/*.md`: OP-222, OP-454, OP-523, OP-666 (outros usos do campo, outras faixas) e OP-581 (a origem, `sem_desfecho`, encaminhada a T-147 que gerou T-189 so com (a)-(d)). Nenhuma duplicata viva para os pontos 5 a 7.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
