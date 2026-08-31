---
id: OP-538
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-135
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-08-31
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

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
