---
id: Z-024
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: propor.js
origem: T-128, confirmacao por agente-3 em 2026-08-31: T-132 nasceu sem eu a selecionar
ator_fechamento: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Z-024 — propor.js confirmar sem --aceitar cria TODAS as tarefas propostas: aceitar e o default e recusar exige selecao, o inverso do que revisor-critico.md 12 declara

## O que esta errado

`research/ferramentas/propor.js:242` recusa proposta so quando `--aceitar` esta preenchida (`if (aceitas.size && !aceitas.has(marca))`). Omitir a flag aceita TODAS as propostas de tipo `tarefa`, e nao existe forma de recusar todas. `research/governanca/papeis/revisor-critico.md` secao 12 declara o oposto: "Recusar e o caso comum". Medido em 2026-08-31: `agente-3` rodou `confirmar --task-dir research/tarefas/T-128 --ator agente-3` sem `--aceitar` pretendendo nao selecionar a proposta 3, e `T-132` foi criada mesmo assim.

## O menor conserto

Exigir a decisao em vez de inferi-la do vazio: tornar `--aceitar` obrigatorio quando ha proposta de tipo `tarefa` pendente, aceitando `--aceitar nenhuma` como recusa explicita de todas. Assim o silencio deixa de significar aceitacao.
