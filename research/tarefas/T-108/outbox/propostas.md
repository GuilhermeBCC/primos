---
id: PROP-T-108
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: o corpo `## Instrucoes` de `T-108/tarefa.md` continua sendo a emenda de tres fragmentos truncados no primeiro newline, e o reparo de OP-452 so cobriu os dois campos do front matter
- tipo: defeito
- classe: residuo-de-conserto
- papel: zelador
- porque: **Medido nesta rodada, por leitura das duas fontes congeladas no bundle desta
  tarefa** (`bundle/tarefa.md` e `bundle/arquivos/research/tarefas/T-086/outbox/propostas.md`,
  `sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca` conferido pelo
  meu `outbox/codigo/conferir-digests.js`), e nao herdado do briefing: o campo `porque` da
  proposta de origem tem **643 B** quando as quebras de continuacao sao normalizadas, e do
  que sobrevive no corpo `## Instrucoes` da `tarefa.md` sao **83 B** -- exatamente a primeira
  linha fisica do campo, prefixo estrito, **560 B perdidos, 87%**. O corte e no primeiro
  newline, nao numa fronteira semantica: o que sobra ("`T-086` mediu que o poder contra erro
  raro **e** demonstravel, e mediu isso em dois") e emendado ao criterio de morte tambem
  truncado ("...nenhum mutante de uma edicao do catalogo") e a linha de permissao, e o
  resultado le como um paragrafo inteiro e nao e. O mesmo corte atingiu os outros dois
  campos da mesma emenda: `objetivo` 76 B de 223, e `morte` 80 B de 355.
  **O que ja foi consertado, e o que nao foi:** o reparo aplicado em 2026-08-31 (evento
  `000008`) restaurou byte a byte os campos `objetivo` e `criterio_de_morte` **do front
  matter** -- conferi os dois contra a proposta congelada nesta rodada e os dois estao
  INTEGROS. O corpo `## Instrucoes` do mesmo arquivo ficou de fora. `OP-431` e `OP-452`
  estao ambas `encerrada` e nenhuma das duas nomeia o corpo: o achado esta **aberto e sem
  registro**, e e por isso que ele precisa de rota propria em vez de morrer dentro desta
  pasta.
  **O ganho concreto:** o contrato vinculante de uma tarefa e o front matter, e ele esta
  integro -- mas o corpo `## Instrucoes` e o que um agente le primeiro ao abrir a tarefa, e
  hoje ele apresenta como frase inteira uma emenda de tres fragmentos. Quem ler o corpo sem
  abrir a proposta de origem perde a justificativa inteira da tarefa (o argumento de que
  "subconjunto de tamanho 1 nao e excluido por um maximo de tamanho 2") e le no lugar dela
  uma frase que termina no meio.
  **O que se perde ao nao fazer:** o defeito e de familia -- mesmo gerador, mesmo corte no
  primeiro newline -- e nada mede hoje **quantas outras `tarefa.md` do acervo tem o corpo
  emendado do mesmo jeito**. Esta rodada mediu UMA, e so a desta tarefa, porque so as fontes
  desta tarefa estao no meu bundle. Fechar so esta deixa a familia sem denominador; por isso
  o pedido inclui varrer as demais `research/tarefas/*/tarefa.md` contra as propostas de
  origem antes de decidir o escopo do conserto.
  **Fora do escopo desta tarefa, e deliberadamente:** eu nao consertei nada disso. Nao e
  objeto de `T-108`, o contrato vinculante esta integro e conferido, e o texto integral do
  campo esta transcrito no ANEXO A de `bundle/instrucoes.md`, lido da proposta congelada.
