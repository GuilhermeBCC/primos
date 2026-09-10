---
id: T-166
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-166
estado_operacional: cancelada
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se o conjunto de chaves de topo de um caso sem plano for **identico** ao de `plan_found` (22 chaves, mesmos nomes), a tarefa falha por nao ter objeto: a trava atual ja cobria os dois casos e a limitacao declarada em `T-143` §9 era conservadora demais. Medicao: rodar `motor.py` sobre um caso cujo `criterio` nao seja alcancavel e comparar `Object.keys(resumo).sort()` com a lista congelada.
criado_em: 2026-09-07T15:49:20.474Z
atualizado_em: 2026-09-10T15:31:49.070Z
---

# T-166 — congelar o conjunto de chaves de resumo.json tambem para o caso SEM plano

## Objetivo

medir se o conjunto de 22 chaves de topo de `resumo.json` e o mesmo quando a busca NAO acha plano, e estender a trava de `T-143` ao caso, ou declarar por escrito que ela vale so para `plan_found`.

## Instrucoes

Proposta pelo executor de T-143, confirmada por agente-1. Motivo declarado: a trava de `T-143` foi medida contra **um** caso (`plan_found`, um passo, uma citacao). `main()` le `r.get('blocking_frontier')` e `r.get('atomic_steps')` com `.get`, e nao com indexacao direta — o que sugere que essas chaves podem faltar em algum caminho. Se faltarem, a trava (1) falha por motivo errado no primeiro caso sem plano que alguem testar, e o reflexo sera afrouxa-la. Vale medir antes que isso aconteca, porque uma trava afrouxada por falso alarme e pior que trava nenhuma. `T-143` declarou este limite em vez de esconde-lo; esta proposta e o trabalho que ele aponta. CRITERIO DE MORTE: se o conjunto de chaves de topo de um caso sem plano for **identico** ao de `plan_found` (22 chaves, mesmos nomes), a tarefa falha por nao ter objeto: a trava atual ja cobria os dois casos e a limitacao declarada em `T-143` §9 era conservadora demais. Medicao: rodar `motor.py` sobre um caso cujo `criterio` nao seja alcancavel e comparar `Object.keys(resumo).sort()` com a lista congelada. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
