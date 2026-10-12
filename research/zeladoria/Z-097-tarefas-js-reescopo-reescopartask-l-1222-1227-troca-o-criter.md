---
id: Z-097
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/tarefas.js
origem: integrador-T226-s1, conformidade de T-226
ator_fechamento: zelador-2026-10-12-s1
criado_em: 2026-10-10
atualizado_em: 2026-10-12
---

# Z-097 — tarefas.js reescopo (reescoparTask, l.1222-1227) troca o criterio_de_morte do front matter e copia fields.instructions intacto: o corpo ## Instrucoes de tarefa.md continua com o 'CRITERIO DE MORTE:' antigo. Medido em T-226 (corpo '!= 257', front matter '< 257' e '> 257' por OP-882); comparacao exata corpo x front matter diverge em 10 de 12 tarefas com evento tarefa.reescopo (T-082,T-089,T-105,T-106,T-108,T-109,T-157,T-159,T-200,T-226; T-089..T-109 sao tambem o corte de OP-633)

## O que esta errado

`research/ferramentas/tarefas.js` l.1222-1227 (`reescoparTask`) renderiza `tarefa.md` com o
`criterio_de_morte` novo no front matter e `instructions: fields.instructions` copiado sem
mudanca; quando o corpo `## Instrucoes` traz o criterio embutido (`CRITERIO DE MORTE: ...`,
texto de `propor.js confirmar`), o reescopo deixa duas versoes do contrato no mesmo arquivo.

Medicao (integrador-T226-s1, 2026-10-10): script de comparacao exata entre o trecho
`CRITERIO DE MORTE: ... NAO promover` do corpo e o `criterio_de_morte:` do front matter, rodado
sobre as tarefas de `research/tarefas/` com arquivo `eventos/*reescopo*`: 12 tarefas, 10
divergentes (lista no titulo). Em T-226 o corpo diz `!= 257 -> defeito` e o front matter, pelo
evento `eventos/000004-tarefa-reescopo.md` (listado por `ls research/tarefas/T-226/eventos`), `< 257 -> defeito; > 257 -> compativel`. Em T-226 nao mudou veredito: a montagem
declarou a divergencia em `bundle/instrucoes.md` l.28-36 e o ramo aplicado (`= 257`) e identico nas
duas redacoes. O risco e a tarefa seguinte cuja montagem nao escreva essa nota.

## O menor conserto

Sugestao, nao vinculante: no reescopo, quando `--morte` muda e o corpo contem
`CRITERIO DE MORTE:`, substituir esse trecho pelo criterio novo (ou anexar ao corpo uma linha
"criterio de morte reescopado no evento NNNNNN; vale o front matter"). As 10 tarefas existentes
sao registro datado: nota, nao reescrita. T-089..T-109 se sobrepoem a `OP-633` (corte de parser),
causa distinta.
