---
id: OP-445
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-107
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# OP-445 — artefato de outbox de tarefa bloqueada e incongelavel: replay.js e varredura_w.txt de T-106 devolvem id nulo e artefatoOutboxConcluida os recusa por estado_operacional bloqueada, e era o instrumento que OP-251 preservou

## Oportunidade

Artefato nao-`.md` na `outbox/` de uma tarefa cujo `estado_operacional` nao e `concluida` e
irresoluvel para `montar-contexto.js`, e por isso nao pode entrar no bundle de nenhuma tarefa
filha — mesmo quando esse artefato e exatamente o instrumento que uma oportunidade anterior
ampliou a allowlist para preservar.

## Por que vale

Medido na etapa 0 da montagem de `T-107`, em 2026-08-26, chamando `parseMarkdownFile` do
proprio `research/ferramentas/metadata.js` sobre os dois artefatos nao-`.md` da outbox de
`T-106`: `research/tarefas/T-106/outbox/codigo/replay.js` devolve `id` **nulo** e
`research/tarefas/T-106/outbox/tabelas/varredura_w.txt` devolve `id` **nulo**, porque
artefato de outbox nasce sem front matter.

`montar-contexto.js` tem duas portas para o lado `research/`: `researchFrameworkSource`, que
exige `id` de front matter igual a entidade pedida, e `artefatoOutboxConcluida`, que aceita
por caminho qualquer arquivo sob `research/tarefas/T-NNN/outbox/` **desde que a tarefa
produtora esteja `concluida`**. `research/tarefas/T-106/tarefa.md` traz
`estado_operacional: bloqueada`, entao a segunda porta responde `null` e os dois arquivos
ficam irresoluveis.

O ganho concreto de registrar: `OP-251` ampliou a allowlist da outbox de `T-106` exatamente
para que `replay.js` fosse gravado e o proximo executor nao o reimplementasse — que era o
conserto que `RC-T-072` achado 3 pediu depois de medir que o replay de `T-072` "nao esta no
repositorio nem na entrega". O ciclo nao fechou na primeira oportunidade de fechar: `T-106`
foi bloqueada por `RC-T-106`, e o instrumento ficou inalcancavel para `T-107`.

O que se perde ao nao fazer: toda tarefa filha de uma tarefa sob parecer bloqueante paga a
reimplementacao do instrumento ou, como a montagem de `T-107` fez, transcreve a tabela a mao
para dentro das instrucoes com o `sha256` da fonte — remedio que funciona para dado e **nao**
funciona para codigo.

## Custo estimado

Baixo a medio. O ponto de conserto e unico e nomeado: `artefatoOutboxConcluida` em
`research/ferramentas/montar-contexto.js`. O que a torna cara e a decisao, nao a edicao —
`OP-336` mede a permissividade oposta no mesmo estado da tarefa, entao o criterio novo tem de
valer para os dois lados de uma vez, e nao ha como consertar um sem declarar o outro.

## Criterio de morte

Se, sobre `research/tarefas/T-106` com `estado_operacional: bloqueada` inalterado, uma
montagem pedir `research/tarefas/T-106/outbox/codigo/replay.js` e a resolucao continuar
devolvendo `null`, o conserto nao alcancou o caso medido e a tarefa derivada falhou. Se o
conserto passar a aceitar tambem os `.md` que `OP-336` mede como permissivos demais, ele
trocou um defeito por outro e igualmente falhou.

## Busca de duplicata

Buscadas as oportunidades citadas na linhagem de montagem de `T-107`. **Nao** e duplicata de
`OP-174`, que mede `.py`/`.csv` de tarefa **concluida** e esta **encerrada em 2026-08-26**
justamente por ter aberto a porta por caminho — esta e o residuo dela. **Nao** e duplicata de
`OP-336`, que mede a permissividade oposta (`.md` de outbox de tarefa nao concluida sendo
congelado sem consultar `estado_operacional`). As duas juntas dizem que o mesmo estado da
tarefa produz congelamento permissivo demais para `.md` e restritivo demais para `.js` e
`.txt`, e essa assimetria e o objeto desta oportunidade.

## Decisao

**Encerrada em 2026-08-26 pela solução conjunta com `OP-336`.** A resolução por caminho agora
reconhece artefato de qualquer extensão e informa o estado da produtora. Uma fonte de tarefa
`bloqueada` pode ser congelada quando o manifesto fixa `origem_estado: bloqueada`; sem essa
decisão explícita, permanece recusada.

A regressão `OP-336 OP-445 OP-448 OP-458` passou dentro do comando que resultou em **2/2**
testes do grupo, cobrindo simetricamente permissividade de `.md` e reutilização de código/dado.
