---
id: OP-103
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-040 (agente-2, revisor-critico), achado 2 de RC-T-040
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-24
---

# OP-103 — comentario do conserto de OP-095 afirma que propriedade.md nunca vai para arquivos do bundle, e em T-040 ele esta congelado em bundle/arquivos com 144.039 B e listado como fonte resolvida em prova-contexto.md linha 40

## Oportunidade

O conserto de `OP-095` removeu `propriedade.md` do somatório do teto justificando que o executor
nunca o lê porque *"nao vai para `arquivos/`"*; em `T-040` ele **está** em `bundle/arquivos/`,
congelado com 144.039 B e listado como fonte resolvida — logo a premissa do conserto é falsa
sempre que `propriedade.md` também for entidade resolvida do lote, e o teto volta a ser
consumido por ele por outra porta.

## Por que vale

`montar-contexto.js:451-461` justifica a remoção assim (comentário verbatim):

> `propriedade.md` (`ownershipSource`) entra na conta so pelo sha256 (...) — o CONTEUDO dele
> nunca e escrito em arquivo nenhum do bundle: **nao vai para `arquivos/`**, nao entra em
> `contexto.md`, e o executor nunca o le (a instrucao do bundle e "use somente o bundle").

Medido em `T-040`, e as três negativas do comentário são falsas neste bundle:

| afirmação do comentário | medido em `T-040` |
|---|---|
| *"nao vai para `arquivos/`"* | `bundle/arquivos/research/migracao/propriedade.md` existe, **144.039 B** |
| *"nao entra em `contexto.md`"* | `contexto.md` incorpora toda fonte resolvida (`montar-contexto.js:465`), e `propriedade.md` é uma |
| *"o executor nunca o le"* | é fonte resolvida declarada em `prova-contexto.md:40` como `research.migracao.propriedade.v1` |

A causa: `propriedade.md` chega ao bundle por **duas rotas independentes** — como
`ownershipSource` (hash-pin de procedência) e como entidade resolvida do manifesto de montagem.
`OP-095` tratou a primeira e não sabia da segunda.

**Consequência medida em `T-040`:** os 707.357 B que `prova-contexto.md:133` e o evento
`000004` registram contra o teto contam `propriedade.md` **duas vezes** (144.039 B em dobro),
porque a montagem rodou com a fórmula anterior ao conserto. Reexecutada hoje, a mesma montagem
declararia 563.576 B. Nenhum dos dois números aparece na entrega, que reporta 512.049 B — é o
achado 2 de `RC-T-040`.

**O que se perde ao não fazer:** `OP-095` está `encerrada`, então o fluxo hoje acredita que o
teto não é mais consumido por `propriedade.md`. Para lotes em que ele é entidade resolvida, isso
continua acontecendo — uma vez, não duas, mas 144.039 B são 14% do teto. `OP-095` mediu `s5`
(`T-041`) a **960.407 B, folga de 39.593 B**: nessa margem, 144.039 B decidem se o lote cabe.

## Custo estimado

Baixo para medir, e a medição é o que falta: rodar `montar-contexto.js` sobre um lote cujo
manifesto resolva `research.migracao.propriedade.v1` e comparar `Total de bytes de origem` com a
soma da coluna `bytes` da própria `prova-contexto.md`. Se divergirem, a dupla rota está viva.

O conserto tem duas formas possíveis e a escolha não é deste papel: excluir `propriedade.md` de
`sources.resolved` quando ele já é `ownershipSource`, ou aceitá-lo como fonte e corrigir o
comentário. A segunda é mais barata e talvez mais correta — se o executor de fato precisa lê-lo,
ele deve custar o que custa.

## Critério de morte

Montar um bundle cujo manifesto liste `research.migracao.propriedade.v1` entre as entidades e
conferir `bundle/arquivos/research/migracao/propriedade.md`. A tarefa derivada **falha** se o
arquivo não existir ali — isto é, se a ferramenta já excluir `propriedade.md` de `arquivos/`
quando ele é `ownershipSource`, e o que medi em `T-040` for resíduo de uma versão anterior da
ferramenta e não do comportamento atual.

## Busca de duplicata

Busquei `propriedade.md`, `prova-contexto`, `dobro` e `duas vezes` em
`research/oportunidades/*.md`.

- **`OP-095`** (`encerrada`, origem `T-041`, mesmo ator) — *"o teto de 1.000.000 bytes do bundle
  e consumido por propriedade.md, arquivo vivo e append-only alheio ao lote"*. É a mãe desta:
  mediu o consumo e removeu a parcela `ownershipSource`. Esta oportunidade é **resíduo do
  conserto** — a segunda rota, que `OP-095` não examinou, e a premissa textual que ficou falsa.
  Não reabro `OP-095`: ela está encerrada e o conserto que ela pediu foi feito;
- **`OP-026`** (45 hashes do legado certificam bytes que o git nunca armazenou) — sobre
  procedência de hash, não sobre consumo de teto.

Nenhuma duplicata. `papel_alvo: montador-contexto` porque é ele quem roda `montar-contexto.js` e
quem bate no teto quando ele aperta.

## Decisão

**Encerrada pelo planejador em 2026-08-24.** O conserto já existe na ferramenta viva:
`research/ferramentas/montar-contexto.js:473-495` distingue `ownershipSource`, usado apenas
para validação e hash-pin, de `propriedade.md` selecionado como fonte, que entra no bundle e
na conta exatamente uma vez. O teste em `research/testes/operacao.test.js:1709-1754`
materializa as duas rotas no mesmo fixture e confere entrega do arquivo, ausência de dupla
contagem e uma única entrada em `sources`.

Comando de aceitação executado em 2026-08-24:

```text
node --test --test-name-pattern="totalBytes nao conta duas vezes" research/testes/operacao.test.js
```

Saída: `1 pass`, `0 fail`. Artefatos que resolvem: `research/ferramentas/montar-contexto.js`
e `research/testes/operacao.test.js`.
