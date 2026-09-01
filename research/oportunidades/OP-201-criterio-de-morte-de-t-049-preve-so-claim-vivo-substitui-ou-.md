---
id: OP-201
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-049 (proposta 4 do executor agente-1, confirmada por agente-2; conflito C3 de prova-contexto.md)
papel_alvo: planejador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-049/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-049/bundle/arquivos/legacy/brain/REGISTRY.md@6b62cde389b4
atualizado_em: 2026-08-31
---

# OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo declara C-013 retratado em 4 sitios sem registro no ledger: o terceiro estado nao cabe em nenhuma das duas saidas

## Oportunidade

O criterio de morte de `T-049` oferece duas saidas que pressupoem claim vivo (`substitui` ou `convive`), e o acervo declara `C-013` retratado em quatro sitios sem nenhum registro no ledger — um terceiro estado que nenhuma das duas acomoda.

## Por que vale

Medido contra as fontes congeladas do bundle de T-049 e reconferido pelo revisor: `REGISTRY.md:21`, `REGISTRY.md:22`, `F-02_curvas_elipticas.md:7` e `F-02_curvas_elipticas.md:30` afirmam a retratacao de `C-013`, enquanto `RETRACTIONS.md` nao a registra — `grep -F "C-013"` e `grep -F "0.894"` dao **0** nas **13** entradas (`R-09` retrata o enunciado de `C-012`; `R-10` retrata `theta_S1=0.363`, numero e estimador diferentes). A linha 101 do mesmo REGISTRY ainda carrega o warning e nao a marca de retratacao aplicada a `C-012`, `C-004`, `C-034` e `C-046`. O que se perde ao nao fazer: o defeito de desenho fica no criterio e nao no registro, e quem escrever o proximo criterio de morte sobre a linha 101 repete a omissao. O ganho: a proxima tarefa sobre a linha 101 nasce com a saida "claim retratado" prevista.

## Custo estimado

Baixo: e ato de quem escreve criterio de morte, nao experimento. Custa uma revisao do modelo de saidas para claims em estado disputado.

## Critério de morte

Se o proximo criterio de morte escrito sobre um claim em estado disputado ja previr a saida "claim retratado" sem esta oportunidade, ela era desnecessaria e morre.

## Busca de duplicata

PARCIAL e declarada: `OP-136` e `OP-156` ja medem a retratacao afirmada e nao registrada. Esta NAO as duplica porque o alvo aqui e o criterio de morte que nao previu a saida, nao o acervo. O executor declarou que aceitaria virar anotacao em `OP-136`; o revisor manteve como oportunidade propria por `papel_alvo: planejador` — o consumidor e quem escreve criterio, nao quem cura o acervo.

## Decisão

**Encerrada em 2026-08-31.** Consertado: adicionada clausula ao item 2 da secao 2 de research/governanca/papeis/planejador.md exigindo que criterio de morte sobre claim em estado disputado (retratado em algum sitio sem registro no ledger) preveja explicitamente a terceira saida 'claim retratado sem registro no ledger', alem das duas ja previstas (substitui/convive). Historico registrado. T-049 (origem) ja concluiu sem travar nesse buraco, mas o defeito de desenho generico persistia para o proximo criterio.
