---
id: OP-458
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-074
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-458 — o portao artefatoOutboxConcluida barrou a fonte de origem do enunciado desta tarefa

## Oportunidade

O portao `artefatoOutboxConcluida` so aceita outbox de tarefa em `concluida`, e ja barrou
`bloqueada`, `em_revisao` (OP-448) e agora `em_conformidade`: a lista de estados barrados e a
lista de todos os estados vivos menos um, logo o portao esta escrito pelo estado errado.

## Por que vale

Medido em T-074: `research/tarefas/T-053/outbox/resultado.md` e a origem declarada do
enunciado de T-074 e nao pode entrar no bundle, porque T-053 esta em `em_conformidade`.
`OP-448` ja registra o mesmo portao para `bloqueada` e `em_revisao`; `em_conformidade` e o
terceiro estado vivo a cair na mesma recusa.

Ganho concreto de tratar como um so defeito: a montagem de T-074 teve de compensar com o
resultado de T-075 e com o dado persistido, e conseguiu — mas a conferencia das 7 colunas
antigas contra `gate_orbitas_s1_311.csv` ficou herdada em vez de reproduzida, e isso esta
declarado como limitacao no resultado (T-074, §2).

O que se perde ao nao fazer: toda tarefa que dependa de entrega de tarefa ainda em julgamento
vai repetir esse remendo, e cada remendo vira uma limitacao declarada a mais num resultado.

## Custo estimado

Baixo em codigo (a condicao esta num ponto so de `montar-contexto.js`), medio em decisao: o
portao existe para nao congelar artefato que ainda pode mudar, e quem decidir precisa dizer a
partir de qual estado a outbox para de mudar.

## Critério de morte

Falha se, varridos os bundles montados, nenhuma outra montagem alem de T-074 e das de OP-448
tiver sido barrada por este portao — porque ai sao dois casos isolados e nao um portao mal
escrito. Falha tambem se existir estado vivo em que a outbox comprovadamente ainda muda depois
de citada, porque ai o portao esta certo e o remendo e o preco correto.

## Busca de duplicata

`OP-448` cobre o MESMO portao para `bloqueada` e `em_revisao`. Esta oportunidade nao e
duplicata dele: acrescenta o terceiro estado e propoe tratar a lista inteira como um defeito
so. Se o triador preferir, o encaminhamento correto e fundir em OP-448 e fechar esta como
duplicata — o achado nao se perde nos dois caminhos.

## Decisão

**Encerrada em 2026-08-26 como terceiro caso absorvido pela causa-raiz de `OP-448`.**
`em_conformidade` segue o mesmo contrato dos demais estados vivos: a fonte entra com
`origem_estado: em_conformidade` conferido no build. A solução não depende de acrescentar cada
novo estado a uma allowlist e mantém explícito que o artefato ainda é uma fotografia mutável.

A regressão conjunta `OP-336 OP-445 OP-448 OP-458` cobre o predicado único; não ficou um ramo
específico para `em_conformidade` que possa divergir dos demais.
