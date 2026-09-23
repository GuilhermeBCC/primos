---
id: OP-711
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: RC-T-128-r2 achado 2 (T-128 segunda volta); declarado por RES-T-128 sec. 6.5 e pelas linhas 93-94 de bundle/prova-contexto.md
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-711 — dependencia estatica fora de research/ e incongelavel e cai obrigatoriamente em Exclusoes: lib/legado.js e lib/registry-parser.js sao dependencias diretas de migrar.js — parseRegistryFile e o parser que o portao 2 COMPARA — e nenhum bundle pode conter nenhuma das duas; OP-176 fechou o mesmo limite so para AGENTS.md

## Oportunidade

<!-- uma frase falseável -->

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: perguntas 2 e 5 negativas.** As seções `Oportunidade` e `Critério de morte` estão vazias, e `planejar.js` recusa pelos mesmos dois motivos na triagem de máquina (`node research/ferramentas/planejar.js --ator planejador-g1`, lista `recusadas`). O título descreve um limite real (`lib/legado.js` e `lib/registry-parser.js` não congeláveis), vizinho de `OP-609` (`aceita`). Pode voltar como `aberta` preenchida, ou ser anexada como caso a `OP-609` por quem a executar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
