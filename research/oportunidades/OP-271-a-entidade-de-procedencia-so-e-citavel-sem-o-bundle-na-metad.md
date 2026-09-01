---
id: OP-271
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-079
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-079/bundle/arquivos/legacy/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-079/bundle/arquivos/legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md@3c27edfa8cd1
  - research/tarefas/T-079/bundle/arquivos/research/governanca/protocolos/historico-de-arquivo.md@2b74778742f4
  - research/tarefas/T-079/outbox/PREC-C093-item7-xylouris-2007.md@dfa0abb753dd
atualizado_em: 2026-08-31
---

# OP-271 — a entidade de procedencia so e citavel sem o bundle na metade externa; as cinco citacoes internas apontam para research/tarefas/T-079/bundle/arquivos/, que e pasta de tarefa e nao superficie permanente

> Achado medido pelo executor de `T-079` (`agente-3`) ao cumprir o criterio de aceitacao 4
> daquela tarefa, e proposto na outbox dela. Encaminhado verbatim por `agente-1` ao decidir
> `PROP-T-079`, porque `propor.js confirmar` nao cria oportunidade (`OP-150`, `OP-215`). O
> `papel_alvo: montador-contexto` veio declarado na proposta.

## Oportunidade

`PREC-C093-item7-xylouris-2007.md`, instalada em `research/evidencias/externas/`, so e
citavel sem o bundle na **metade externa**: as cinco citacoes verbatim de **cadeia interna**
resolvem apenas enquanto `research/tarefas/T-079/bundle/arquivos/` existir.

A metade que ficou de fato independente e a fonte externa — URL, `sha256` do PDF, modo de
extracao (`pdftotext -raw`) e numeros de linha, tudo reproduzivel sem a pasta. A metade que
nao ficou sao estas cinco:

- `T-059` `resultado.md`, linhas 134, 144 e 155;
- `T-054` `resultado.md`, linha 308;
- `REGISTRY.md`, linha 208;
- `PROPOSTA.md` de `P-012`, linha 62;
- o proprio `XYL-0709-4676-extrato.md`.

Bundle e declarado imutavel-por-construcao e isento de historico em
`historico-de-arquivo.md` secao 1 — **isento de historico nao e permanente**.

## Por que vale

- **ganho:** que a entidade instalada em `research/evidencias/externas/` sobreviva a qualquer
  poda de bundle;
- **o que se perde ao nao fazer:** uma superficie citavel cujas citacoes apontam para dentro
  de pasta de tarefa — que e a **mesma anatomia** que `T-079` existiu para consertar, so que
  um nivel acima. Por isso a classe e `residuo-de-conserto`: o defeito foi criado por
  consertar outra coisa.

## Custo estimado

Medio. Barato medir (varrer os caminhos citados por toda entidade de
`research/evidencias/externas/`); o custo esta na saida escolhida — extrair as cinco citacoes
para superficie permanente, ou declarar em norma que bundle citado por entidade permanente
nao pode ser podado, que e obrigacao nova sobre o montador.

## Criterio de morte

A tarefa derivada falha se, medindo os caminhos citados por toda entidade de
`research/evidencias/externas/`, nenhuma delas depender de pasta de tarefa para resolver
citacao verbatim — isto e, se a dependencia medida aqui nao existir de fato.

## Busca de duplicata

Antes de criar, sobre `research/oportunidades/*.md`:
`grep -ril "poda de bundle\|nao permanente\|superficie permanente\|superficie citavel"` — 0
arquivos pre-existentes; `grep -ril "evidencias/externas"` — 10 arquivos, todos sobre o
conteudo das evidencias (`C-081`, `C-108`, `C-093`, refutadores, fronteira de `F-01/F-04`) e
nenhum sobre a permanencia do caminho citado. Nenhuma duplicata encontrada.

## Decisão

**Aceita em 2026-08-31, bloqueada por mistura de alvos protegidos.** As cinco citações
internas que dependem de `research/tarefas/T-079/bundle/arquivos/` para resolver estão em
locais que este lote não pode tocar: `T-059/resultado.md` e `T-054/resultado.md` são
`outbox/` de tarefas concluídas/bloqueadas (imutáveis por construção,
`research/governanca/protocolos/historico-de-arquivo.md` §1); `REGISTRY.md` e a
`PROPOSTA.md` de `P-012` vivem em `legacy/brain/`, isto é `fontes-legadas/brain/` no
checkout atual — dono-exclusivo (`PAPEIS.md` §7, `DESPERTAR.md`); e o próprio
`XYL-0709-4676-extrato.md` é fonte externa congelada com licença restrita. Extrair as cinco
citações para uma superfície permanente, como a oportunidade propõe, exigiria editar pelo
menos quatro alvos protegidos por três regras diferentes ao mesmo tempo. A alternativa —
declarar em norma que bundle citado por entidade permanente não pode ser podado — é edição de
`research/governanca/protocolos/`, também governança protegida. Não há caminho aberto para
mim aqui sem cruzar uma dessas fronteiras.
