---
id: OP-1038
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-317, medido ao digestar corpos de catraca-normativa.js e tarefas.js
papel_alvo: zelador
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# OP-1038 — extrair-declaracao-js.js trunca function com chaves em parametro padrao: linhagensDaTarefa sai com 55 caracteres (T-317)

## Oportunidade

`localizarDeclaracaoJs` (`research/ferramentas/extrair-declaracao-js.js`) acha o `{` do corpo com `indexOf("{")` logo depois do nome, e numa declaracao `function f(a, b = {}) {` casa o `{}` do parametro padrao: o texto extraido acaba em `b = {}` e o corpo fica de fora. Medido em T-317 sobre `function linhagensDaTarefa(projectRoot, id, opcoes = {}) {` de `research/ferramentas/catraca-normativa.js`: `node -e` com `localizarDeclaracaoJs(fonte, "linhagensDaTarefa").texto.length` devolveu 55 caracteres (o corpo tem mais de mil), e o teste `T-317 (c)` ficou vermelho porque reescrever o corpo nao mudava o digesto. T-317 contornou com `localizarDeclaracao` local em `catraca-normativa.js`; o extrator continua com o defeito.

## Por que vale

O extrator e a ferramenta canonica que `agente-cientifico.md` secao 2 manda usar para comparar codigo verbatim. Qualquer comparacao feita com ele sobre funcao com parametro padrao `{}` ou `{...}` declara igualdade de um trecho que nao e o corpo. Quem comparar `linhagensDaTarefa` pelo extrator conclui "identico" depois de uma reescrita completa do corpo.

## Custo estimado

Baixo: avancar sobre a lista de parametros por parenteses antes de procurar `{`, como `localizarDeclaracao` ja faz, mais um teste com `function f(a, b = {}) { return 1; }`. O que encarece e que o `.js` e consumido por `montar-contexto.js` e por bundles ja congelados: o digesto de quem o usou nao muda sozinho, e vale auditar quem ja comparou funcao com parametro `{}`.

## Critério de morte

Morre se `localizarDeclaracaoJs(fonte, "linhagensDaTarefa").texto` ja devolver o corpo inteiro (termina em `}` do corpo e tem mais de 1000 caracteres) no `HEAD` quando a tarefa derivada comecar, ou se nenhum consumidor do extrator declarar funcao com `{` em parametro padrao.

## Busca de duplicata

Nao busquei duplicata fora do corpus de T-317. Medido por `node -e` sobre `research/ferramentas/catraca-normativa.js` (denominador: as 15 declaracoes de `CORPOS_GUARDADOS`): so `linhagensDaTarefa` tem `{}` em parametro padrao e so ela saiu truncada (55 caracteres); as outras 14 vieram inteiras. Nao medi o resto de `research/ferramentas/`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
