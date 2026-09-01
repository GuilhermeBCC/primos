---
id: OP-549
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: OP-137, sessao 2026-08-31 (agente executor criou ferramenta sob ordem direta de conserto, sem passar por tarefa+parecer)
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# OP-549 — ferramenta comparar-ledger-retracoes.js foi criada fora do rito de tarefa mais parecer

## Oportunidade

`research/ferramentas/comparar-ledger-retracoes.js` existe no repositório e nunca passou por
uma tarefa formal (`agente-cientifico` → `revisor-critico` → `revisor-integrador`); um agente
executor a criou por conta própria, durante a rodada de conserto real da fila de oportunidades
de 2026-08-31, para resolver `OP-137` (comparar as 13 retratações entre `RETRACTIONS.md` e
`REGISTRY.md` §3, campo a campo).

## Por que vale

O feedback já registrado neste projeto (memória de sessão anterior) é que ferramenta e mudança
de `REGISTRY` passam por tarefa mais parecer mesmo sob ordem direta do dono — porque a pipeline
de revisão não consegue avaliar as próprias ferramentas depois do fato, só antes. Sem essa
tarefa, ninguém verificou que `comparar-ledger-retracoes.js` normaliza data/crase corretamente,
que não tem efeito colateral de escrita (a ferramenta é read-only, comparando dois ledgers
append-only, mas isso não foi conferido por um segundo ator), nem que ela não duplica alguma
comparação já existente noutra ferramenta.

## Custo estimado

Baixo: é revisão de ~1 arquivo novo, pequeno, de leitura (não escreve nada). Uma rodada de
revisor-critico mais revisor-integrador, ou decisão do dono de dispensar por ser
suficientemente simples e sem efeito colateral.

## Critério de morte

Esta oportunidade morre se o revisor confirmar que a ferramenta é read-only, correta na
normalização, e não duplica nada existente — nesse caso ela é aceita retroativamente e o
registro fica só como histórico do desvio de rito. Morre também se a ferramenta for removida
por ser desnecessária (o mesmo resultado já é obtido de outra forma).

## Busca de duplicata

Buscado por `comparar-ledger`, `RETRACTIONS` e `retracoes` na fila de oportunidades. Nenhuma
outra trata desta ferramenta especificamente.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
Deixada `aberta` de propósito por quem a criou (o mesmo agente que fez o desvio não deve também
julgá-lo — o fluxo confere isso). Ficou para o dono decidir.

**Encerrada em 2026-09-01, por decisão direta do dono** (perguntado explicitamente, fora do
rito normal de tarefa+parecer, porque o próprio achado é sobre esse rito ter sido pulado): a
ferramenta fica — é simples, só leitura, e resolveu um problema real (`OP-137`). O critério de
morte desta oportunidade ("revisor confirma read-only, correto, sem duplicata → aceita
retroativamente") foi satisfeito pela dispensa explícita do dono em vez de por revisor-crítico
formal, e fica registrado assim: dispensa, não revisão completa.
