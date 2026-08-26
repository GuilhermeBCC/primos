---
id: OP-448
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-112
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-448 — o portao artefatoOutboxConcluida recusa tambem em_revisao, nao so bloqueada: replay.js de T-106 (bloqueada) e estatistica.js de T-107 (em_revisao) devolvem os dois resolucao null, e sao os dois instrumentos que o objetivo de T-112 nomeia

## Oportunidade

O portao `artefatoOutboxConcluida` de `research/ferramentas/montar-contexto.js` exige
`estado_operacional === "concluida"` da tarefa produtora, e por isso recusa artefato nao-`.md`
de outbox tambem quando a produtora esta em `em_revisao` — nao so em `bloqueada`, que e o unico
estado que `OP-445` mediu.

## Por que vale

Medido por mim na etapa 0 da montagem de `T-112`, em 2026-08-26, chamando
`artefatoOutboxConcluida` exportado por `research/ferramentas/montar-contexto.js` e
`parseMarkdownFile` de `research/ferramentas/metadata.js` sobre os quatro artefatos nao-`.md`
das outboxes de `T-106` e `T-107`:

| caminho pedido | `id` de front matter | `estado_operacional` da produtora | resolucao |
|---|---|---|---|
| `research/tarefas/T-106/outbox/codigo/replay.js` | `null` | `bloqueada` | `null` |
| `research/tarefas/T-106/outbox/tabelas/varredura_w.txt` | `null` | `bloqueada` | `null` |
| `research/tarefas/T-107/outbox/codigo/estatistica.js` | `null` | `em_revisao` | `null` |
| `research/tarefas/T-107/outbox/tabelas/ordenacoes.txt` | `null` | `em_revisao` | `null` |

`sha256` das duas fontes de codigo no instante da medicao:
`replay.js` = `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`;
`estatistica.js` = `4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650`.

**Os dois arquivos de codigo sao exatamente os dois instrumentos que o objetivo de `T-112`
nomeia**: `research/tarefas/T-112/tarefa.md` manda "rodar `replay.js` sobre a grade primaria de
`RES-T-106`" e declara que "a formula esta em
`research/tarefas/T-107/outbox/codigo/estatistica.js`". Nenhum dos dois pode entrar no bundle,
entao a montagem de `T-112` nao tem instrumento — e `agente-cientifico.md` §10 proibe consultar
fonte fora do bundle depois de congela-lo.

O ganho concreto, e o que distingue esta oportunidade de `OP-445`: um conserto escrito contra o
enunciado de `OP-445` — "artefato de outbox de tarefa **bloqueada** e incongelavel" — pode
liberar `bloqueada` e deixar `em_revisao` recusada, e `T-112` continuaria sem a formula. O
criterio novo tem de nomear **quais** estados nao-`concluida` sao congelaveis, e nao so abrir o
caso que `OP-445` mediu.

O que se perde ao nao fazer, e aqui e mais caro que a reimplementacao que `OP-445` estima: o
criterio de morte de `T-112` e uma **igualdade exata de permutacao completa** contra
`[5,4,1,2,7,6,3]`, publicada em `RES-T-107` secao 3.2 (leitura `O1`). Um replay reimplementado
nao e byte a byte o de `T-106`, entao qualquer diferenca de ordenacao passa a ser inatribuivel:
nao da para separar "`Q` nao e invariante a forma" de "o replay novo nao e o replay velho". Para
dado, o remedio que a montagem de `T-107` usou — transcrever a tabela a mao nas instrucoes com o
`sha256` da fonte — funciona; para **codigo julgado por igualdade exata de saida**, nao funciona,
e `OP-445` ja dizia isso sem ter medido o caso em que a saida e o proprio veredito.

## Custo estimado

Baixo a medio na edicao, alto na decisao, e a decisao e a mesma de `OP-445`: o ponto de conserto
e unico e nomeado (`artefatoOutboxConcluida`, `research/ferramentas/montar-contexto.js` linhas
141-150), mas `OP-336` mede a permissividade oposta no mesmo estado da tarefa (`.md` de outbox de
tarefa nao concluida congelado sem consultar `estado_operacional`). O criterio novo tem de valer
para os dois lados de uma vez. Esta oportunidade acrescenta um terceiro eixo a essa decisao: o
estado da produtora nao e binario (`concluida` / resto) — `bloqueada` e `em_revisao` tem riscos
de mutabilidade diferentes, e tratar os dois igual e o que produziu a recusa de `T-112`.

## Criterio de morte

Se, com `research/tarefas/T-107` em `estado_operacional: em_revisao` inalterado, uma montagem
pedir `research/tarefas/T-107/outbox/codigo/estatistica.js` e a resolucao continuar devolvendo
`null`, o conserto nao alcancou o caso medido aqui e a tarefa derivada **falhou** — ainda que
tenha resolvido o caso `bloqueada` de `OP-445`. Se o conserto passar a aceitar tambem os `.md`
que `OP-336` mede como permissivos demais, trocou um defeito por outro e igualmente falhou.

## Busca de duplicata

Buscadas por termo exato as oportunidades que citam `artefatoOutboxConcluida`, `outbox` e
`montar-contexto.js`.

**Nao e duplicata de `OP-445`**, que e a irma mais velha e mede o mesmo portao: `OP-445` mede
`bloqueada`, cita so os dois artefatos de `T-106`, e seu criterio de morte esta escrito sobre
`research/tarefas/T-106` com `estado_operacional: bloqueada` inalterado. Um conserto que satisfaz
`OP-445` inteiro pode deixar `em_revisao` recusada. **Nao e duplicata de `OP-336`**, que mede a
permissividade oposta (`.md`). **Nao e duplicata de `OP-174`**, encerrada em 2026-08-26, que mede
`.py`/`.csv` de tarefa **concluida**.

Ausencia de precedente para o eixo "quais estados nao-`concluida`" nao prova originalidade: foi
buscado por termo exato, e `em_revisao` nao aparece em nenhuma oportunidade aberta sobre este
portao.

## Decisao

**Encerrada em 2026-08-26, absorvida na mesma causa-raiz de `OP-336` e `OP-445`.** O contrato
não enumera estados vivos privilegiados: qualquer estado pode ser fotografado se
`origem_estado` for declarado e ainda conferir no `build`. Assim `em_revisao` não é recusado
por extensão nem liberado silenciosamente.

O teste conjunto passou e também prova que uma declaração antiga deixa de autorizar a fonte
quando a tarefa produtora muda de estado.
