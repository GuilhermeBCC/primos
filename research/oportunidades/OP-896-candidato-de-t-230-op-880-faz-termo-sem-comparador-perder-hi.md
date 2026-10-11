---
id: OP-896
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: RC-T-230
papel_alvo: agente-cientifico
criado_em: 2026-10-10
atualizado_em: 2026-10-11
---

# OP-896 — candidato de T-230 (OP-880) faz termo sem comparador perder hits verdadeiros: sigma 1/2 32->2, theta 1/2 23->0 no corpus de T-225; exige casamento assimetrico antes de instalar

## Oportunidade

O candidato de T-230 (`outbox/codigo/portao-precedencia.js`, sha256 91eb894b) transforma o comparador em token tambem quando a consulta nao tem comparador; com casamento assimetrico (consulta sem comparador compara contra a linha sem comparadores), `sigma 1/2` volta a casar `σ = 1/2` e `σ > 1/2` sem que `σ > 1/2` volte a casar `σ = 1/2`.

## Por que vale

Medido em RC-T-230 (buscar das duas versoes sobre as raizes da consulta 2 de T-225, 405 arquivos): `sigma 1/2` 32 -> 2, `theta 1/2` 23 -> 0, `Re(s) 1/2` 4 -> 0, `k 4` 20 -> 6. Os perdidos sao verdadeiros positivos (rh_termometro_espectral.md:36). O portao sustenta afirmacao de ausencia; falso negativo fabrica zero. Sem conserto, o candidato nao pode ser instalado e OP-880 fica aberta.

## Custo estimado

Horas: mudar a comparacao em `buscar` (l.90 e l.95 do candidato) para usar a linha sem comparadores quando a efetiva nao tiver token comparador; um caso a mais no teste novo; refazer P5/P6 incluindo os termos da tabela de RC-T-230.

## Critério de morte

Falha se, depois do conserto, `buscar("sigma 1/2")` sobre as raizes da consulta 2 de T-225 der menos hits que o congelado (32), ou se `σ > 1/2` voltar a casar a linha plantada `σ = 1/2`, ou se algum teste de `operacao.test.js` falhar.

## Busca de duplicata

`ls research/oportunidades | grep -iE "comparador|assimetr"`: so OP-382 e OP-759 (outros temas) e esta. OP-880 e a origem do defeito corrigido; esta OP e o residuo do conserto.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
