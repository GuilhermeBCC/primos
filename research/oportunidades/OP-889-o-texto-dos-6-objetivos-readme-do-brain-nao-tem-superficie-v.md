---
id: OP-889
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-228
criado_em: 2026-10-10
atualizado_em: 2026-10-12
---

# OP-889 — O texto dos 6 objetivos (README do brain) nao tem superficie viva de escrita

## Oportunidade

O texto dos 6 objetivos (antigo legacy/brain/README.md) nao tem superficie viva onde nota, errata ou overlay possa ser aplicado.

## Por que vale

T-228 nao achou onde aplicar a nota A1 sobre o Obj 6 (README l.83): nao e origem declarada em propriedade.md (busca-literal, tabelas/busca-propriedade-brain-readme.json de T-228) e as copias restantes sao so leitura (fontes-t225/git, OP-881) ou bundle congelado (T-044). Sem superficie, toda anotacao dos objetivos vira relacao solta em OP.

## Custo estimado

uma sessao para decidir a superficie; decisao de arquitetura

## Critério de morte

morre se uma superficie viva para o texto dos objetivos ja existir (busca por brain/README em propriedade.md e research/ devolvendo origem declarada)

## Busca de duplicata

`ls research/oportunidades | grep -v .log.md | grep -i -E 'overlay|objetivos|superficie|fontes-e-escrita|artigos|pt-main'` (2026-10-10): so OP-467, OP-609, OP-664, OP-687, nenhuma sobre o mesmo vao. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
