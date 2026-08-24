---
id: OP-190
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-046, proposta 3 do executor, confirmada por agente-1 em RC-T-046
papel_alvo: planejador
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-190 — criterio de morte herdado literal da oportunidade de origem inverte de polaridade quando a tarefa derivada mede em vez de consertar: o caso T-046 sobre OP-054

## Oportunidade

Quando uma tarefa derivada MEDE um defeito em vez de conserta-lo, o criterio de morte
copiado literalmente da oportunidade de origem inverte de polaridade: ele manda marcar
`falhou` exatamente quando a medicao CONFIRMA o defeito.

## Por que vale

Medido em RES-T-046 secao 6 contra os dois arquivos congelados, e e o achado 1 de RC-T-046.
OP-054 escreve o criterio como teste do conserto ("despachou => consertado"); T-046 foi
escopada em `bundle/instrucoes.md` como medicao ("medir se o gatilho tem quem o
verifique"), e o mesmo texto, lido literalmente, manda `falhou` quando a medicao confirma
o defeito. O efeito ja se materializou: RES-T-046 secao 7 declarou `passou`, que nao e
derivavel do criterio como pre-registrado, e RC-T-046 abriu parecer `maior` por isso.
Nao e caso isolado por construcao: toda tarefa derivada por copia do criterio da
oportunidade de origem herda a inversao quando a derivada mede em vez de consertar. Ao nao
fazer: o revisor resolve a polaridade caso a caso, e a resolucao nao fica registrada em
lugar nenhum.

## Custo estimado

Pequeno se for regra de derivacao (quem deriva declara se a tarefa mede ou conserta, e
reescreve o criterio na polaridade certa); medio se exigir campo novo na tarefa.

## Critério de morte

Derivar uma tarefa de MEDICAO a partir de uma oportunidade cujo criterio esta escrito como
teste de conserto: se o criterio da derivada sair com a mesma polaridade da origem, o
conserto falhou.

## Busca de duplicata

Buscado por `criterio de morte`, `polaridade` e `derivada` na fila. Nao encontrei
oportunidade que trate da polaridade do criterio na derivacao; OP-054 e a origem do caso
concreto, nao da forma geral.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Recusada em 2026-08-24 por duplicata semântica de `OP-226`. Ambas medem o critério de morte copiado verbatim para uma tarefa com verbo diferente e sinal invertido; `OP-226` fica canônica por formular o defeito sistêmico e a reconciliação ausente do front matter.**
