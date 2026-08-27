---
id: Z-018
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: propor.js
origem: T-120 (PROP-T-120 proposta 7, confirmada por agente-1)
ator_fechamento: agente-2
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-018 — propor.js linha 195 trunca o titulo em 120 caracteres sem respeitar limite de palavra, e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas

## O que esta errado

`research/ferramentas/propor.js:195` cortava o titulo com `p.titulo.slice(0, 120)` cru — corte
no meio da palavra e sem marca, entao titulo truncado ficava indistinguivel de titulo completo.
`research/ferramentas/planejar.js:335` tinha a mesma linha.

Medido: o titulo proposto para `T-120` tem 129 caracteres
(`research/tarefas/T-118/outbox/propostas.md:33`); a tarefa nasceu com os 120 primeiros,
terminando em `"...sobrevivem sob "`, e perdeu o `" A e sob Q"` — a metade que nomeia as duas
estatisticas comparadas. A linha 71 do mesmo `propostas.md`, escrita pelo proprio `propor.js`
ao confirmar, registra o titulo INTEIRO: a ferramenta reporta uma coisa e grava outra.

Oito das 123 tarefas tem titulo de exatamente 120 caracteres (todas cortadas por aqui). Quatro
tem 121, 122, 123 e 127 — criadas por `tarefas.js criar`, que nao aplica teto nenhum. O teto de
120 nao e validado em lugar algum; e local destes dois chamadores.

## O menor conserto

`tituloDeTarefa(titulo, max = 120)` em `research/ferramentas/tarefas.js:744`, exportada e usada
pelos dois chamadores: volta ate o ultimo espaco dentro da janela, apara pontuacao de borda e
assina com `…`. Palavra unica maior que o teto cai no corte duro, porque nao ha fronteira
para respeitar. O teto **nao** mudou e `createTask` continua sem validar tamanho — mudar isso
seria decidir escopo, e nao e desta fila.

`T-120` nao foi tocada: titulo de tarefa e artefato de tarefa (fila de oportunidade, nao esta),
e a tarefa esta `em_revisao`.
