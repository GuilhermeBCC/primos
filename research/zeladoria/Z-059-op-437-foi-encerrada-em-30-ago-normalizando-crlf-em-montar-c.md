---
id: Z-059
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: montar-contexto.js
origem: T-148 via RC-T-148-r6
ator_fechamento: agente-1
op: OP-649
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-059 — OP-437 foi encerrada em 30/ago normalizando CRLF em montar-contexto.js, e o defeito voltou pelo caminho que a correcao nao cobre: os pinos que T-148 publica em 07/set sao da arvore CRLF e nao conferem contra o blob LF que gitattributes declara

## O que esta errado

O criterio de morte de `OP-437` diz que ela morre se, *"num checkout limpo […] todos os pinos de
saida de programa gravados depois de 2026-08-18 conferirem sem normalizacao"*. Ela foi
**encerrada** em 2026-08-30 (entrada 3 do `.log.md`) com um conserto em `montar-contexto.js`, que
normaliza CRLF para LF em `txt/csv/tsv/json` sob `research/tarefas/T-NNN/outbox` **antes de plano,
refresh, hash e congelamento** — isto e, no caminho da **montagem**, quando um bundle congela
outbox alheia.

O defeito voltou pelo caminho que essa correcao nao toca: o **executor** pinando por `sha256sum`
sobre a propria arvore de trabalho, e o **revisor** conferindo do mesmo lado. Medido em `T-148`,
em artefatos escritos em 2026-09-04 e pinados em 2026-09-07, ambos posteriores ao encerramento:

| artefato | pinado pela entrega (arvore, CRLF) | blob LF (o que um checkout entrega) |
|---|---|---|
| `research/tarefas/T-148/outbox/tabelas/nulo-do-placar.txt` | `251200dc1db8351e…` | `9e7fe36a390afb8f…` |
| `research/tarefas/T-148/outbox/tabelas/nulo-do-pipeline.txt` | `83bbdbb1a3d88a30…` | `6f4b4671c87876df…` |

`git check-attr text eol` devolve `text: auto, eol: lf` para os dois; `git status --porcelain` na
outbox devolve vazio, entao **o conteudo nao mudou** — a divergencia e so de fim de linha, e e
exatamente a que `OP-437` diz ser indistinguivel de adulteracao para quem so ve o numero. Os pinos
aparecem no motivo do evento `000037` de `T-148` e em `outbox/resultado.md:113-115`.

Cinco voltas de revisao passaram por esses pinos conferindo-os `sha256sum` na arvore, do mesmo
lado em que foram tomados, e por isso conferiram: `RC-T-148-r4` e `r5` aplicaram a disciplina de
`0x0D` a `resultado.md` e nao as tabelas que ele pina.

## O menor conserto

Nao cabe num ato: `montar-contexto.js` ja normaliza e nao e ele que erra. Faltam os dois lados
que `OP-437` nomeou como *"a montagem e a revisao tomarem o digest de saida de programa sobre os
bytes normalizados por padrao"* — e so a montagem foi feita. **Promover**, com o escopo sendo
decidir entre (a) uma ferramenta unica de pino que tome o digest do blob (ou normalize antes do
`sha256sum`) e que executor e revisor usem, ou (b) a convencao de publicar sempre o par
`arvore/blob`, que e o remendo por tarefa que `RES-T-092` §11 ja faz a mao e que `OP-437` julgou
insuficiente. Reabrir `OP-437` tambem e saida possivel, ja que o criterio de morte dela esta
falsificado por artefato posterior ao encerramento.
