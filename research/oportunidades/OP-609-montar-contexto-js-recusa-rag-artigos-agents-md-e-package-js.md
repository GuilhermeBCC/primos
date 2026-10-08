---
id: OP-609
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: sem_desfecho
origem: T-151 (proposta 4, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-10-08
---

# OP-609 — montar-contexto.js recusa .rag/**, artigos/**, AGENTS.md e package.json por falta de linha em propriedade.md, e eles nasceram aqui

## Oportunidade

`montar-contexto.js` recusa congelar qualquer caminho fora de `research/` que nao conste de `research/migracao/propriedade.md` nem da raiz legada `fontes-legadas/`. `.rag/**`, `artigos/**`, `AGENTS.md` e `package.json` caem todos nessa recusa — e nenhum deles e entidade em migracao: nasceram neste repositorio.

## Por que vale

O custo e medido e ja se repetiu: `T-150` registrou a mesma familia sem propor conserto, e `T-151` bateu nela de novo e precisou **transcrever a mao** cinco relatorios de benchmark e a §5 de um preprint para dentro do `manifesto-montagem.md`, em vez de conge-los por hash. Transcricao manual e a forma de congelamento que o fluxo existe para eliminar. Conferido em `research/tarefas/T-151/bundle/prova-contexto.md`, secao *Referencias nao resolvidas*.

## Custo estimado

Baixo, e a decisao e de uma linha: ou `propriedade.md` ganha uma secao de *nascidos aqui*, ou a ferramenta passa a aceitar caminho versionado por git sem exigir registro de migracao. O que a encarece e escolher entre as duas sem enfraquecer a guarda que impede dual-write.

## Critério de morte

Falha se, depois do conserto, `montar-contexto.js` congelar por hash um caminho **em migracao** sem linha em `propriedade.md` — isto e, se a saida escolhida abrir a porta que a guarda existia para fechar.

## Busca de duplicata

Proposta 4 da outbox de `T-151`, confirmada por `agente-2` em 2026-09-05. `T-150` registrou a mesma familia de recusa e escreveu que valia propor sem propor; nenhuma oportunidade aberta foi encontrada com este objeto por este revisor, e a varredura completa da fila fica declarada como nao feita.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-203`.

Agrupada com `OP-771` (mesmo arquivo, mesma decisão de escopo). Premissa reconferida por `grep -n 'caminho fora de legacy/ ou obsidian/' research/ferramentas/montar-contexto.js` em 2026-09-24 (linha 358).

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. `AGENTS.md` fora do congelamento atinge qualquer tarefa cujo objeto seja norma (`OP-739` herda dois caminhos em Referências não resolvidas por esta causa). A tarefa derivada deve primeiro conferir o que `OP-176` (`encerrada`, citada por `OP-711`) já liberou para `AGENTS.md` antes de mexer, porque parte do enunciado pode estar resolvida.

Seis perguntas: (1) vivo pela leitura; conferir `OP-176` antes; (2) morte observável (não abrir a porta para caminho em migração); (3) código existe; (4) sem duplicata viva; (5) conserto a escolher (lista de raízes nascidas aqui); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
