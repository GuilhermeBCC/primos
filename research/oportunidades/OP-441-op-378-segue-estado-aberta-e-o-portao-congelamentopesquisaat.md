---
id: OP-441
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-100, confirmacao de propostas por agente-2
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-441 — OP-378 segue estado: aberta e o portao congelamentoPesquisaAtivo recusou a proposta 3 de T-100, embora o evento 000008 de T-100 (ator arquiteto, 2026-08-25) registre que o dono retirou o congelamento, que e o proprio criterio de morte de OP-378

## Oportunidade

O congelamento de pesquisa nova de `OP-378` ja atingiu o proprio criterio de morte, mas o
portao que o aplica le `estado: aberta` no arquivo e continua recusando propostas.

## Por que vale

Medido nesta rodada. `research/ferramentas/propor.js` (`congelamentoPesquisaAtivo`) decide
pelo regex `^estado: aberta$` no arquivo de `OP-378`, e
`research/oportunidades/OP-378-tarefas-de-pesquisa-nova-ficam-congeladas-enquanto-o-passivo.md`
segue com `estado: aberta` e `atualizado_em: 2026-08-25`. O criterio de morte de `OP-378` diz
verbatim: *"A restricao deixa de se aplicar quando o Guilherme retirar o congelamento"*. O
evento `000008` de `T-100` (ator `arquiteto`, 2026-08-25T16:34:18.945Z) registra que o dono
retirou o congelamento e que `OP-378` *"esta encerrada pelo proprio criterio de morte dela"*.

A consequencia foi medida no mesmo ato: ao confirmar `outbox/propostas.md` de `T-100`, a
proposta 3 — a unica das tres que nasce diretamente do resultado e traz criterio de morte —
foi recusada com *"pesquisa nova congelada por OP-378; proposta nao admitida na fila"*, contra
a decisao do revisor de aceita-la (`--aceitar 3`). O revisor decidiu e o portao sobrepos a
decisao por um estado que o proprio acervo registra como vencido.

O que se perde ao nao fazer: toda proposta de classe `pesquisa` continua sendo recusada na
admissao por uma restricao encerrada, e a recusa fica gravada em `propostas.md` como se fosse
decisao do revisor.

## Custo estimado

Muito baixo: fechar `OP-378` pelo criterio de morte dela e ato do diretor, e o `estado` do
arquivo e o unico byte que o portao le. O que a torna nao trivial e a decisao, nao a edicao:
quem encerra tem de ser quem tem autoridade sobre o congelamento, e nao o revisor que
tropecou nele.

## Critério de morte

Falha se a leitura do evento `000008` de `T-100` nao for ordem do dono retirando o
congelamento — caso em que `OP-378` esta corretamente aberta e o defeito e do evento, nao do
arquivo. Falha tambem se `OP-378` for encerrada e `propor.js confirmar` continuar recusando
proposta de classe `pesquisa`, caso em que a causa e outra e o estado do arquivo nao era o
portao.

## Busca de duplicata

`OP-434` mede um defeito vizinho e distinto: que `despertar.js` nunca le `classe` e por isso
nao aplica `OP-378` no despacho, enquanto `propor.js` a aplica na admissao. Ela e sobre a
assimetria entre os dois portoes; esta e sobre o estado que ambos leem estar vencido. Nenhuma
registra a divergencia entre o evento `000008` de `T-100` e o `estado: aberta` do arquivo.

## Decisão

**Recusada em 2026-08-26 por decisão vigente do dono.** O evento histórico de `T-100`
registrou retirada do congelamento, mas a instrução posterior e explícita desta rodada é
manter tarefas novas de pesquisa congeladas enquanto o passivo operacional é resolvido.
Portanto, `OP-378` aberta e a recusa de propostas `classe: pesquisa` representam o estado
pretendido atual, não um resíduo a consertar.

O caso útil desta oportunidade foi preservado no agrupamento: `OP-434` fechou a assimetria
real entre admissão e despacho. Encerrar `OP-378` aqui contrariaria a prioridade corrente e
reabriria tanto a entrada quanto o estoque de pesquisa.
