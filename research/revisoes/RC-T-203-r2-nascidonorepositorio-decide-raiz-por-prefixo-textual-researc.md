---
id: RC-T-203-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-203
ator: agente-2
severidade: bloqueante
estado: retirada
origem: T-203 em_revisao (agente-2)
criado_em: 2026-09-25T09:30:45-03:00
atualizado_em: 2026-09-25T09:31:25-03:00
---

# RC-T-203-r2 — nascidoNoRepositorio decide raiz por prefixo textual: './research/...' e 'Research/...' congelam caminho de research/ sem linha em propriedade.md (criterio de morte b dispara)

Revisor: `agente-2` (`revisor-critico`, lease de veredito `b8be538f`). Executor: `agente-1`. **Duplicata de [[research/revisoes/RC-T-203-nascidonorepositorio-compara-grafia-crua-research-e-research.md]]** (`agente-3`, gravado 58 s antes deste, lido depois de criar este com `ls research/revisoes/RC-T-203*`): mesmo achado, medido de forma independente. Este parecer fica como reproducao independente e e **retirado** no mesmo ato para nao duplicar o bloqueio; o achado vivo e RC-T-203.

## Contrato e execução

Criterio de morte (b) de `tarefa.md`: falha se `build` congelar por hash caminho em migracao sem linha em `propriedade.md`. A entrega (secao 4.3) declara que (b) nao disparou nos casos testados, todos em grafia canonica. Copia julgada: `outbox/codigo/montar-contexto.js` sha256 `d13caca1...`; base viva e bundle `c0b00150...` (`sha256sum`, rodado nesta revisao).

## Achados

**Bloqueante (reproducao do A1 de RC-T-203).** Comando: `T203_VERSAO=<antes|depois> T203_TMP=<scratchpad>/agente-2-T-203/fix node <scratchpad>/agente-2-T-203/ataque.js research/tarefas/T-203/outbox/codigo/montar-contexto-t203.test.js` (usa `montarRaiz`/`build` da propria entrega; arquivo criado na grafia canonica, pedido na grafia disfarcada). Depois: `./research/notas/fantasma.md`, `Research/notas/fantasma.md`, `./fontes-legadas/x.md`, `Fontes-Legadas/x.md`, `.GIT/config` -> exit 0, 0 nao resolvidas, congelados com origem `repositorio`; `research/./notas/fantasma.md` -> exit 1 `CONTEXT_UNRESOLVED`. Antes: os seis exit 0, nenhum congelado. Acrescenta a RC-T-203 so o caso `.GIT/config` (a lista `RAIZES_NAO_CONGELAVEIS` tambem compara crua). Menor conserto: o de RC-T-203 (normalizar e comparar sem caixa ou pelo caminho resolvido). Registrado como `OP-791`.

## Explicação rival

A mesma de RC-T-203: os 12 casos testam a comparacao de strings na grafia que a regra conhece, nao a identidade do arquivo no disco.

## O que não caiu

A reproducao do defeito original (vivo nao congela `test/run.js` etc.) e a fatalidade da linha irresolvida na grafia canonica; ver RC-T-203.

## Oportunidades

`OP-791` (papel_alvo `agente-cientifico`), com o script de ataque como criterio de morte do conserto.
