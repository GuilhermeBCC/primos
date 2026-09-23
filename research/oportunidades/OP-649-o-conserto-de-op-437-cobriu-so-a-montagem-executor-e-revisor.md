---
id: OP-649
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-059 via T-148/RC-T-148-r6
papel_alvo: planejador
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-649 — o conserto de OP-437 cobriu so a montagem: executor e revisor ainda pinam sha256 sobre a arvore CRLF, e os dois pinos de T-148 nao conferem contra o blob LF que gitattributes declara

## Oportunidade

O criterio de morte de `OP-437` — *"num checkout limpo […] todos os pinos de saida de programa
gravados depois de 2026-08-18 conferirem sem normalizacao"* — esta **falsificado por artefato
posterior ao encerramento dela**: o conserto de 2026-08-30 cobriu apenas o caminho da
**montagem**, e o caminho pelo qual o defeito reaparece e o outro que a propria `OP-437`
nomeara — o **executor** pinando por `sha256sum` sobre a arvore de trabalho e o **revisor**
conferindo do mesmo lado.

## Por que vale

**Medido em `T-148`**, artefatos escritos em 2026-09-04 e pinados em 2026-09-07, ambos
posteriores ao encerramento de `OP-437` em 2026-08-30. Os quatro digests abaixo foram
**recomputados nesta rodada** (`sha256sum` na arvore contra `git show :<caminho> | sha256sum`)
e reproduzem exatamente o que `Z-059` mediu:

| artefato | pinado pela entrega (arvore, CRLF) | blob LF (o que um checkout entrega) |
|---|---|---|
| `research/tarefas/T-148/outbox/tabelas/nulo-do-placar.txt` | `251200dc1db8351e…` | `9e7fe36a390afb8f…` |
| `research/tarefas/T-148/outbox/tabelas/nulo-do-pipeline.txt` | `83bbdbb1a3d88a30…` | `6f4b4671c87876df…` |

`git check-attr text eol` devolve `text: auto, eol: lf` para os dois, e
`git status --porcelain` na outbox devolve vazio: **o conteudo nao mudou**. A divergencia e so
de fim de linha — exatamente a que `OP-437` declara indistinguivel de adulteracao para quem so
ve o numero. Os pinos aparecem no motivo do evento `000037` de `T-148` e em
`outbox/resultado.md:113-115`.

O que se perde ao nao fazer: **cinco voltas de revisao passaram por esses pinos e conferiram**,
porque conferiram `sha256sum` na arvore, do mesmo lado em que os pinos foram tomados.
`RC-T-148-r4` e `r5` aplicaram a disciplina de `0x0D` a `resultado.md` e nao as tabelas que ele
pina. Um pino que so confere do lado em que foi tomado nao e pino — e a revisao nao tem como
descobrir isso sozinha.

## Custo estimado

Baixo em codigo, **medio em decisao de escopo** — e e por isso que isto chega como
oportunidade e nao como conserto de zeladoria. `montar-contexto.js` ja normaliza e nao e ele
que erra; o que falta e escolher entre duas convencoes incompativeis, e a escolha vale para
todo executor e todo revisor daqui para frente:

- **(a) uma ferramenta unica de pino** que tome o digest do blob (ou normalize antes do
  `sha256sum`), e que executor e revisor sejam obrigados a usar. Fecha o defeito na raiz, ao
  custo de uma ferramenta nova e de reciclar a instrucao dos dois papeis;
- **(b) a convencao de publicar sempre o par `arvore/blob`**, que e o remendo por tarefa que
  `RES-T-092` §11 ja faz a mao — e que a propria `OP-437` julgou insuficiente.

Reabrir `OP-437` em vez de aceitar esta e saida legitima, ja que o criterio de morte dela esta
falsificado; a escolha entre reabrir e tratar como achado novo tambem e do planejador.

## Criterio de morte

Num checkout limpo, recomputar todo pino de `sha256` sobre saida de programa gravado **depois
da data em que o conserto entrar** e encontrar **todos** conferindo sem normalizacao manual —
incluindo os pinos tomados pelo executor fora do caminho de montagem. Se um unico pino
posterior ao conserto exigir normalizacao para conferir, a tarefa derivada falhou.

## Busca de duplicata

Varridas as 127 (de 649) oportunidades cujo corpo cita `CRLF`, `eol`, `sha256` ou `pino`, esta inclusa.
Duas tocam o mesmo defeito e **nenhuma o cobre**:

- **`OP-437`** (`encerrada` em 2026-08-30) — e a origem. Nomeou os dois lados, *"a montagem e a
  revisao tomarem o digest de saida de programa sobre os bytes normalizados por padrao"*, e so
  a montagem foi feita. Esta oportunidade e o residuo declarado desse conserto;
- **`OP-590`** (`aberta`, `papel_alvo: revisor-integrador`) — **adjacente, nao duplicata.**
  Ela mede o caminho da **montagem** e a lacuna de **extensao**: `montar-contexto.js` normaliza
  `txt/csv/tsv/json` mas escopou fora as fontes `.md`, e 2 dos 51 pinos de
  `bundle/prova-contexto.md` de `T-120` nao conferem por isso. Aqui o caminho e **fora da
  montagem** (executor e revisor com `sha256sum` na arvore) e as extensoes ja estao na lista
  que a montagem normaliza — a montagem simplesmente nao passa por estes pinos. Se o
  planejador optar por (a), a ferramenta unica de pino provavelmente fecha as duas; se optar
  por (b), fecha so esta. **Decidir se as duas viram uma tarefa e do planejador**, e e a razao
  de esta ficar registrada com a outra nomeada em vez de fundida por um zelador.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A morte é observável num checkout limpo. `OP-437` está `encerrada`, e esta OP mostra que o conserto dela só cobriu a montagem.

Seis perguntas: (1) vivo pela leitura: os dois pinos de `T-148` não conferem contra o blob LF; (2) morte observável; (3) —; (4) sem duplicata viva; (5) conserto nomeado (pinar sobre o blob LF também no executor e no revisor); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
