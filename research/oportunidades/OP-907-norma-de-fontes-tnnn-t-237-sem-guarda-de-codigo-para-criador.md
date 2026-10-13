---
id: OP-907
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-237 (critico-T237-s1)
criado_em: 2026-10-12
atualizado_em: 2026-10-13
---

# OP-907 — Norma de fontes-tNNN (T-237) sem guarda de codigo para criador, verbatim e licenca; artigos/ sem guarda

## Oportunidade

`validar.js` (`RAIZ_FONTE_EXTERNA = /^fontes-t\d+$/`, T-231) aceita `fontes-tNNN/` com qualquer NNN, qualquer autor e qualquer conteudo que tenha sidecar com `alvo_sha256`; a norma de T-237 (secao 8: NNN = tarefa criadora, so verbatim ou so-no-git, bytes imutaveis) e a regra de `artigos/` (secao 7) ficam so no rito. A afirmacao cai se um teste plantar raiz com NNN sem tarefa, ou com extrato/script, e o portao reprovar.

## Por que vale

`fontes-t225/` tem `scripts/excerto.js`, `portao/*.json` e extratos (`formalization-extrato.yaml`, `CONTENTS-familias.txt`), e 50 sidecars escritos por T-231: o proprio precedente passa no portao e contradiz a secao 8. Sem guarda, a classe nova nao distingue verbatim de saida do projeto. A norma tambem nada diz de licenca/redistribuicao das copias (relevante a DEC-011).

## Custo estimado

Guarda em `validar.js` e nivel 3 (3 linhagens); a barra de quorum, nao o codigo, e o custo.

## Critério de morte

Morre se o portao ja reprovar a raiz plantada `fontes-t999/` (sem T-999) e a raiz com arquivo sem `fonte_referencia`; controle: plantar ambos numa copia e rodar `node research/ferramentas/validar.js`.

## Busca de duplicata

`ls research/oportunidades | grep -v log.md | grep -i -E "fontes-t|artigos"` (critico-T237-s1, 2026-10-12): OP-881, OP-891, OP-898 (origens de T-237, tratam da ausencia de norma, nao da de guarda). Sem duplicata exata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
