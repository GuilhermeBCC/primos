---
id: OP-1083
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-328 (parecer RC-T-328, proposta 2 do executor)
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1083 — Testes que copiam research/ferramentas para raiz temporaria quebram com MODULE_NOT_FOUND a cada dependencia nova de lib/

## Oportunidade

Testes que copiam `research/ferramentas/` para uma raiz temporaria quebram com MODULE_NOT_FOUND toda vez que uma ferramenta copiada ganha `require` para fora da pasta (aqui `../../lib/legado.js`); a hipotese e que um helper unico de copia isolada (ferramentas mais `lib/`) elimina essa classe de regressao, medida por: acrescentar um `require` fantasma de `lib/` numa ferramenta e nenhum teste de copia falhar.

## Por que vale

T-328 acrescentou `require("../../lib/legado.js")` em `validar.js`, `propriedade.js`, `guardas-superficie.js`, `montar-contexto.js` e `propor.js`. O executor relata (resultado.md §7) que `T-177 ponta-a-ponta`, `T-174 E3.6` e `T-201 M3` passaram a falhar com MODULE_NOT_FOUND porque copiam a pasta de ferramentas sem `lib/`; consertou colocando `lib/legado.js` na lista de copia de `catraca-normativa.test.js` e tornando preguicoso o require em `propor.js`. Medido pelo critico (parecer RC-T-328), motor `git grep` do Git 2.47.1.windows.2 sobre `research/testes/*.js` e `test/*.js`: 6 arquivos de teste casam o padrao de copia ou lista de `research/ferramentas` (`catraca-normativa`, `corpus-semantico`, `frente-cientifica`, `guardas-superficie`, `operacao`, `oportunidades-arquivada`) e 5 usam `cpSync`; a lista de `lib/` copiada e escrita a mao em cada um. Perda ao nao fazer: a proxima dependencia de `lib/` repete o defeito, e o conserto de T-328 (require preguicoso em `propor.js`) e o tipo de remendo que esconde a causa; o nivel 3 inclui `catraca-normativa.test.js`, entao cada novo nome na lista de copia e edicao de arquivo guardado.

## Custo estimado

Medio-baixo: um helper `copiarFerramentas(destino)` em `research/testes/` (ou `test/`) e migrar 5 a 6 testes para ele; o que encarece e que `catraca-normativa.test.js` e nivel 3 (rito de tres linhagens) e que o helper precisa copiar o fecho transitivo de `require`, nao uma lista.

## Critério de morte

A tarefa derivada falha se, com o helper instalado, acrescentar `require("../../lib/nao-existe-ainda.js")` num `require` dentro de `research/ferramentas/validar.js` de uma copia descartavel continuar derrubando algum dos testes que copiam ferramentas apenas por MODULE_NOT_FOUND (a causa nao foi tratada), ou se a migracao mudar o veredito de algum teste existente na arvore atual (`npm test` com contagem diferente de passes sem explicacao).

## Busca de duplicata

Motor `grep` GNU 3.0 (Git Bash), denominador 2160 arquivos `research/oportunidades/OP-*.md`. `grep -l -E MODULE_NOT_FOUND` acha OP-394 (montar-contexto nao fecha dependencias transitivas ao congelar ferramenta) e OP-414 (exclusao de `legacy/`): tratam bundle e raiz legada, nao a copia de ferramentas em teste. `grep -l -E "copia isolada|arvoreExecutavel"` acha OP-774, OP-782, OP-798, OP-805, OP-812, OP-816 entre outras, que usam o termo por outro motivo (frente reservada, bundle, criterio de morte). Nenhuma propoe helper unico de copia para testes. Controle positivo: o mesmo motor reencontra OP-1082 desta rodada pelo termo ENOENT. Origem: proposta 2 de `research/tarefas/T-328/outbox/propostas.md`; evidencia do vermelho em `research/tarefas/T-328/outbox/resultado.md` §7.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
