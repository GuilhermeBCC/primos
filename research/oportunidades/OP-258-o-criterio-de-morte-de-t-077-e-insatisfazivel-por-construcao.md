---
id: OP-258
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-077 (revisao critica, agente-3)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-077/bundle/instrucoes.md@a514bada4efc
  - research/tarefas/T-077/outbox/codigo/analise.js@06a1bc9df9fa
atualizado_em: 2026-08-31
---

# OP-258 — o criterio de morte de T-077 e insatisfazivel por construcao: representante e injetivo nas 29 e E-rep separa 118755 de 118755 alvos de tamanho 5, taxa exata 1,000

## Oportunidade

O critério de morte de `T-077` só dispara se NENHUM rótulo produzido pela enumeração de
T-053 particionar exatamente `{28,221,226,550,563}` contra as outras 24 — e `representante`
é coluna congelada da tabela (A) do próprio bundle e é injetiva nas 29, logo o antecedente do
critério é falso para TODO subconjunto de tamanho 5 e o ramo de falha é inalcançável.

## Por que vale

Medido em `T-077/outbox/tabelas/saida_analise.txt` bloco 3B: o rótulo `E-rep` (a máscara
canônica, isto é `representante`) separa **118.755 de 118.755** alvos de tamanho 5, taxa exata
`1,000`. Recomputado de forma independente pelo revisor-crítico de `T-077` (`agente-3`),
reconstruindo as 572 órbitas a partir de `FACTORS`/`transformFactor` do item (I) do bundle sem
reusar `analise.js`: mesma taxa, censo = 118755.

Agrava que as próprias `instrucoes.md` da montagem apontam `representante` como "o rótulo que
NENHUMA medição anterior usou" e o congelam: o bundle entrega, no mesmo parágrafo, o rótulo
indicado para a busca e o rótulo que torna o critério de parada inalcançável.

Ao não registrar, a próxima varredura por rótulo herda um critério que não pode falhar e gasta
uma rodada inteira para redescobrir isso — que é o que `T-077` gastou.

## Custo estimado

Baixo. A correção é de formulação, não de medição: o critério tem de excluir rótulos injetivos,
ou exigir taxa exata de censo abaixo de um limiar, como o critério de `T-078` já faz. Quem
formula é o `planejador`; a medição que sustenta a correção já está feita e é reproduzível.

## Critério de morte

Falha se, varridos os critérios de morte das tarefas de varredura já criadas, o teste "existe
rótulo no conjunto varrido com número de valores distintos igual ao número de objetos" devolver
falso em todos — porque então rótulo injetivo dentro do conjunto é acidente de `T-077` e não
classe, e a correção de formulação não se paga.

## Busca de duplicata

Buscado `criterio de morte` sobre `research/oportunidades/*.md` (20 arquivos com hit) e
`propor.js` (20 arquivos). Encontradas, e nenhuma é a mesma: `OP-132` (a CLASSE "critério de
morte com ramos insatisfazíveis por construção", medida em `T-044`), `OP-254` e `OP-255` (as
duas instâncias em `T-076`), `OP-104` e `OP-167` (critério que mede objeto diferente do que a
frase promete). Esta é a instância de `T-077`, com mecanismo próprio — injetividade de uma
coluna congelada — e pertence à classe de `OP-132`.

## Decisão

**Aceita em 2026-08-31, bloqueada por imutabilidade de bundle + autoridade de reescopo.**
Conferi: `research/tarefas/T-077/bundle/instrucoes.md` continua com o critério de morte que
só falha se nenhum rótulo particionar exatamente os 5 alvos — e `representante` segue coluna
congelada da tabela (A), injetiva nas 29, tornando o ramo de falha inalcançável, como medido
pelo revisor-crítico. O conserto correto — reformular o critério para excluir rótulos
injetivos ou exigir taxa de censo abaixo de limiar — é trabalho de **remontagem** de `T-077`:
`bundle/instrucoes.md` é imutável por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1), e a própria oportunidade
declara `papel_alvo: planejador` porque só quem reescopa a tarefa pode reescrever o contrato.
O padrão desse ato — `reescopo`, exclusivo de `diretor`/`planejador` sobre tarefa `bloqueada`
— está confirmado no evento 000010 de `T-082` ("Reescrever criterio de morte ... e reescopo,
que e do diretor"), mesma anatomia aqui. Este lote não autoriza reescopo nem criação de
tarefa nova, então não há arquivo que eu possa editar para consertar isto de verdade sem
violar essa fronteira.
