---
id: OP-909
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-237 reentrega (critico-T237-s1)
criado_em: 2026-10-12
atualizado_em: 2026-10-13
---

# OP-909 — OBJETIVOS.md sem guarda do bloco do dono e notas de artigos/ de T-228/T-233/T-234 sem .log.md

## Oportunidade

(1) Editar o bloco `inicio-texto-do-dono`/`fim-texto-do-dono` de `research/objetivos/OBJETIVOS.md` so gera aviso de digest, sem recusa (controle da simulacao de T-237); (2) as notas datadas que T-228, T-233 e T-234 gravaram em `artigos/05_riemann_geometric_constraint/{en,pt}/main.tex` e `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex` nao tem `<arquivo>.log.md`, que a secao 7.5 da norma nova exige a partir da primeira alteracao (medido: `find artigos -name "*.log.md"` devolve zero). A afirmacao cai se o portao passar a reprovar (1) ou se os historicos forem criados.

## Por que vale

Sem guarda, o bloco de autoria exclusiva do dono e protegido so por rito; sem historico, as tres notas ja aplicadas nao tem porque registrado. Complementa OP-907 (criador/verbatim/licenca e artigos/).

## Custo estimado

(2) barato: tres historicos pelo protocolo `historico-de-arquivo.md`. (1) toca `validar.js` (nivel 3).

## Critério de morte

Morre se `find artigos -name "*.log.md"` listar os historicos dos tres arquivos e o portao reprovar edicao do bloco do dono numa copia.

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "objetivos|artigos"` (critico-T237-s1, 2026-10-12): OP-891, OP-889 (origens), OP-907 (adjacente, escopo diferente). Sem duplicata exata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
