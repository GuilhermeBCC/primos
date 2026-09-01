---
id: OP-110
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: recusada
origem: T-034 (agente-2, revisor-critico, fechamento de em_revisao)
papel_alvo: diretor
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-034/outbox/resultado.md@b81906b25804
atualizado_em: 2026-08-31
---

# OP-110 — secao 1 da entrega de T-034 afirma dicotomia diretor-ou-material que a propria secao 2.2 refuta, e o conserto de uma frase pedido por RC-T-034 A1 nao foi aplicado antes do fechamento

## Oportunidade

A entrega de `T-034` fecha a secao que aplica o criterio de morte com uma dicotomia causal
— *"a ausencia de objeto era falta de diretor, nao falta de material"*
(`research/tarefas/T-034/outbox/resultado.md:31-32`) — que a **propria entrega** refuta duas
secoes adiante, ao medir uma terceira causa em `mertens`: falso negativo do heuristico de
migracao (`:75-88`). `RC-T-034` registrou isso como achado **A1**, severidade `maior`, com o
conserto nomeado em uma frase e nenhum numero a mudar. A tarefa saiu de `em_revisao` para
`em_conformidade` com a frase intacta.

Falseavel: se `resultado.md:31-32` deixar de oferecer duas causas exclusivas, ou se a linha
75-88 deixar de medir uma terceira, este achado morre.

## Por que vale

**O medido, fechando `T-034` em 2026-08-16.**

| item | onde | estado |
|---|---|---|
| a frase de `A1` | `T-034/outbox/resultado.md:31-32` | **inalterada** desde `2026-08-14` |
| o conserto pedido | `RC-T-034`, secao *Menor conserto*, item 1 | **nao aplicado** |
| a terceira causa que a refuta | `T-034/outbox/resultado.md:75-88` | escrita, e correta |
| o achado `A2` (mesmo parecer) | `OP-062`, `OP-063` | **roteado**, corpo carrega o achado |
| o achado `A3` (mesmo parecer) | `OP-061` | **roteado**, ressalva escrita |

`A1` e o unico dos tres achados de `RC-T-034` sem rota fora da pasta da tarefa: `A2` e `A3`
foram encaminhados pelo proprio parecerista ao decidir as propostas, e `A1` nao, porque o
conserto dele era dentro da entrega. Fechada a revisao de merito, a entrega deixa de ter
executor vivo e o conserto deixa de ter quem o faca — este registro existe para que a medicao nao morra junto.

**O que se perde ao nao fazer.** A contagem da entrega esta certa e foi reconferida item a
item pelo parecer; o que fica errado e a **leitura causal** que a entrega oferece a quem so
ler a secao 1. Quem herdar essa leitura conclui que os 16 labs sem objeto eram falta de
diretor, e nao vai procurar falsos negativos do heuristico de migracao nas outras familias
de entidade migradas — que e exatamente o que `OP-061` pede para conferir nos 12 casos
candidatos. A frase da secao 1 e o resumo; e o resumo que viaja.

**Severidade herdada, e ela nao foi rebaixada.** `RC-T-034` classificou `A1` como `maior`
(*sobrevive, com escopo menor que o declarado*), nao `bloqueante`, e disse por escrito que
nao impede integracao — a explicacao rival nao esta escondida, esta no mesmo documento. A
transicao para `em_conformidade` respeitou isso. O que este registro afirma nao e que a
entrega deveria ter sido barrada: e que um `maior` cujo conserto nao foi aplicado sai da
fila sem deixar rastro se ninguem o registrar.

## Custo estimado

**Baixo, e e uma frase.** A entrega ja contem, em `:75-88`, tudo de que a frase precisa para
ficar verdadeira; nenhum numero muda, nenhuma medicao se refaz. `RC-T-034` chegou a escrever
a substituta:

> *"o legado tinha material; a ausencia de objeto em `lab.md` foi, em ao menos um caso medido
> (`mertens`), falso negativo da migracao, e no restante falta de diretor"*

**A decisao que nao e mecanica** e onde escrever, e ela nao e de quem registra: `T-034` ja
passou de `em_revisao`, e `outbox/` de entrega fechada e ledger, nao rascunho. As duas formas visiveis
sao (a) corrigir no lugar com entrada de historico, se o protocolo de historico-de-arquivo
admitir emenda de outbox fechada, ou (b) deixar a entrega intacta e escrever a correcao onde
a leitura causal e de fato consumida — `OP-061`, que ja carrega os 12 candidatos. Quem triar
decide; **este registro nao escolhe por ele**, e nao ter escolhido e proposital.

## Critério de morte

A tarefa derivada falha se, ao abrir `research/tarefas/T-034/outbox/resultado.md`, a frase
de `:31-32` **ja** separar as tres causas (material / falso negativo da migracao / diretor),
ou se a leitura de duas causas exclusivas nao aparecer em nenhum documento vivo que cite
`T-034` — porque entao nao ha resumo errado viajando, e o conserto nao tem alvo.

Falha tambem, e por razao mais dura, se a triagem concluir que emendar `outbox/` de entrega
fechada e proibido **e** que `OP-061` ja carrega a ressalva causal: nesse caso nao ha
trabalho a fazer, so o registro de que a leitura foi corrigida em outro lugar.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `T-034`, `RC-T-034` e pela string
literal `falta de diretor`.

- **`T-034` aparece em 18 oportunidades.** As 10 de `OP-058` a `OP-067` sao as propostas do
  executor, encaminhadas por `agente-3`; nenhuma trata da frase da secao 1;
- **`OP-061`** e a mais proxima — carrega a ressalva `A3` sobre o numero *13 de 16* e mede o
  falso negativo do heuristico. Trata da **causa**; nao trata do **resumo** da entrega que a
  contradiz. Sao o mesmo fato visto de dois lados, e por isso este documento aponta para ela
  como uma das duas saidas possiveis;
- **`OP-068`** e **`OP-069`** sao achados do mesmo parecer sobre o *fluxo* (vocabulario de
  severidade, data `undefined`), nao sobre a entrega;
- a string `falta de diretor` fora da pasta de `T-034` aparece so em `OP-019` (a oportunidade
  de origem, que a usa como hipotese a testar — nao como conclusao) e no proprio `RC-T-034`.

**Nenhuma duplicata.**

## Decisão

**Recusada pelo planejador em 2026-08-31.** A própria oportunidade não nomeia o menor
conserto de forma acionável: ela lista duas rotas possíveis (emendar `outbox/` de entrega
fechada, ou deixar a leitura corrigida só em `OP-061`) e diz explicitamente "quem triar
decide; este registro não escolhe por ele" — falta uma decisão de protocolo (se emenda de
outbox fechado é permitida) antes de haver tarefa executável, e o próprio critério de morte
prevê o cenário em que não há trabalho a fazer porque `OP-061` já carrega a ressalva causal.
Some-se a isso a fila de tarefas no teto (22/12). Fica registrada e reversível.
