---
id: OP-538
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-135
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-538 — a prova-contexto de T-135 declara ZERO exclusoes enquanto o bundle omite as seis ENTRADAS POR CAMINHO que a tarefa nomeia

## Oportunidade

A `prova-contexto.md` de `T-135` traz as tabelas `## Exclusoes` e `## Referencias nao resolvidas` VAZIAS, e ao mesmo tempo `bundle/arquivos/` nao congela nenhuma das seis ENTRADAS POR CAMINHO que a `tarefa.md` nomeia.

## Por que vale

Desde 2026-08-25 a separacao entre quem escolhe as fontes e quem mede dentro delas caiu com a aposentadoria do `montador-contexto`, e o que ficou no lugar foi a pergunta 10 do `revisor-critico`: ler a lista de exclusoes e perguntar se a conclusao sobreviveria a cada fonte excluida estar dentro (`PAPEIS.md` §8). Esse controle so funciona se a lista for fiel. Em `T-135` ela declara zero exclusoes enquanto omite 6 de 6 entradas nomeadas — `research/ferramentas/harness/motor.py`, `harness/PROVENIENCIA.md`, `research/schemas/execucao.schema.md`, `research/tarefas/T-134/outbox/resultado.md`, `research/revisoes/RC-T-126-*.md` e `.rag/harness-piloto/caso.json`. O critico que confiar na tabela conclui que nada foi deixado de fora, quando tudo que a tarefa nomeou ficou. Aqui a conclusao sobreviveu porque as fontes estao vivas no repositorio e eu as li de la; a proxima pode nao sobreviver, e a tabela nao vai avisar.

## Custo estimado

Baixo: comparar as ENTRADAS POR CAMINHO da `tarefa.md` contra as linhas de `## Fontes incorporadas` e emitir na tabela `## Exclusoes` (ou em `## Referencias nao resolvidas`) toda entrada nomeada que nao virou fonte congelada. E a mesma comparacao que a montagem ja faz para resolver caminhos.

## Critério de morte

Se ao varrer os bundles existentes as ENTRADAS POR CAMINHO ausentes de `arquivos/` ja aparecerem em `## Exclusoes` ou em `## Referencias nao resolvidas` na maioria dos casos, `T-135` e excecao e nao ha defeito sistemico: a tarefa derivada falha.

## Busca de duplicata

Buscado por `prova-contexto`, `exclusoes` e `bundle` na fila aberta; nada encontrado sobre a tabela de exclusoes divergir das entradas nomeadas pela tarefa.

## Decisão

**Encerrada em 2026-09-01.** Mesmo conserto de `OP-534`/`OP-542` (mesma causa raiz, três
tarefas): `research/ferramentas/montar-contexto.js` ganhou `entradasPorCaminhoDaTarefa()` e
`entradasNaoCongeladas()`, e `mountContext()` publica a diferença em
`## Entradas nomeadas na tarefa e nao congeladas` de `prova-contexto.md` quando há gap.

Validado contra o bundle real: rodando a comparação sobre
`research/tarefas/T-135/bundle/{tarefa.md,prova-contexto.md}` ela reproduz exatamente as 6 de 6
`ENTRADAS POR CAMINHO` que este achado mediu (`motor.py`, `PROVENIENCIA.md`,
`execucao.schema.md`, `T-134/outbox/resultado.md`, `RC-T-126-*.md`,
`.rag/harness-piloto/caso.json` — inclusive o coringa `*` foi tratado). Dois testes novos em
`research/testes/operacao.test.js` cobrem caso com gap e sem gap. `node --test
research/testes/operacao.test.js` — 158 testes, 158 passando.

Encerrada por cima do parecer bloqueante `RC-T-135` (`--mesmo-com-parecer true`): a severidade
bloqueante desse parecer vem dos achados 1-5 (bugs de contagem de citação em `T-135`, código
não relacionado a `montar-contexto.js`); o próprio parecer classifica este achado (o que originou
`OP-538`) como *"não é achado bloqueante contra T-135"*, textualmente.
