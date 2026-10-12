---
id: OP-890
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

# OP-890 — Nao ha rota de ferramenta para overlay datado em documento preparado/validado ja existente

## Oportunidade

Nao ha rota de ferramenta para acrescentar overlay datado a documento ja existente em research/linhagens/ (fase preparada/validada).

## Por que vale

FONTES-E-ESCRITA.md 2 admite para o legado 'apenas overlay/relacao', mas preparar-linhagem.js aplicar recusa destino existente; as notas A3 e A5 de T-228 caem nesse vao, e o unico precedente (2026-08-31) foi edicao direta por ordem do dono.

## Custo estimado

uma sessao de ferramenta + parecer

## Critério de morte

morre se preparar-linhagem.js (ou outra ferramenta do integrador) ja aceitar overlay de cabecalho em destino existente

## Busca de duplicata

`ls research/oportunidades | grep -v .log.md | grep -i -E 'overlay|objetivos|superficie|fontes-e-escrita|artigos|pt-main'` (2026-10-10): so OP-467, OP-609, OP-664, OP-687, nenhuma sobre o mesmo vao. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
