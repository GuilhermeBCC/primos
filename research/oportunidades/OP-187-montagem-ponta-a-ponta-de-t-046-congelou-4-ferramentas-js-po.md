---
id: OP-187
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-046, montagem por agente-2
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-24
---

# OP-187 — montagem ponta a ponta de T-046 congelou 4 ferramentas .js por sha256, que e o item (a) que OP-141 declara pendente: 46 fontes, 532.751 B, preflight PASSOU com 2484 documentos

## Oportunidade

O conserto que o arquiteto aplicou em `metadata.js` em 2026-08-18 funciona ponta a ponta:
uma montagem real congelou quatro ferramentas de `research/ferramentas/` por sha256, o que e
exatamente o item (a) que `OP-141` declara pendente ao explicar por que segue `aberta`.

## Por que vale

`OP-141` diz, no proprio corpo: *"nenhuma montagem foi refeita ponta a ponta ainda — as tres
voltaram para `contexto_pendente` e podem bloquear de novo por outro motivo"*. Este registro e
a medicao que faltava para esse item, e ela veio de uma montagem de verdade, nao de teste.

Medido na montagem de `T-046` (comandos, nao leitura):

- `node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-046
  --manifest research/tarefas/T-046/manifesto-montagem.md` -> `exit=0`, 46 fontes,
  `unresolvedReferences` = 1 (so `AGENTS.md`, por `OP-176`), `exclusions` = 2, ambas declaradas;
- `ls research/tarefas/T-046/bundle/arquivos/research/ferramentas/` -> `despertar.js`,
  `planejar.js`, `retrospectiva.js`, `tarefas.js`;
- `sha256sum` das copias congeladas bate byte a byte com a origem — conferido para
  `despertar.js` (`18c861d8...944e6`) e `retrospectiva.js` (`a0f8f83f...e588f`), que sao os dois
  arquivos que a medicao original de `OP-141` nomeia;
- `grep -n "Total de bytes" research/tarefas/T-046/bundle/prova-contexto.md` -> `532751`, de
  `1000000`;
- `npm run research:preflight` -> `PASSOU: 2484 documentos, 2484 IDs`.

O que se perde ao nao registrar: `OP-141` fica aberta por um item ja satisfeito, e a proxima
pessoa que a ler repete a montagem para descobrir o mesmo. E o padrao que `DESPERTAR.md` §2
descreve — achado que so chega ao destino quando alguem o transporta a mao.

**Limite do que este registro afirma.** Ele cobre o item (a) e nada mais. Os outros dois itens
que `OP-141` deixa em aberto continuam de pe e NAO foram medidos aqui: (b) `validar.js` varre so
`.md`, entao os blocos `research-meta` das 21 ferramentas seguem lidos e nunca conferidos — o
`preflight` acima conta 2484 *documentos* e nada indica que algum `.js` esteja entre eles; e (c)
o teste de regressao para a assimetria `.js` sob legado x sob `research/` continua sem existir.
Este registro tambem nao afirma que as 21 ferramentas congelam: quatro congelaram.

## Custo estimado

Nenhum: o trabalho ja foi feito e pago pela montagem de `T-046`. O que resta e uma decisao de
triagem — encerrar o item (a) de `OP-141` ou nao —, e encerrar e do planejador, como a propria
`OP-141` diz.

## Critério de morte

Reler `OP-141` depois desta decisao: se o item (a) continuar listado como pendente sem que
ninguem tenha contestado a medicao acima, a tarefa derivada falhou. Contestacao vale como
sucesso — o que nao vale e o item seguir aberto por ninguem ter olhado.

## Busca de duplicata

`grep -l "research-meta" research/oportunidades/*.md` e leitura das oportunidades abertas com
`papel_alvo: montador-contexto` roteadas para esta ordem. Encontrado: `OP-141`, que este
registro alimenta e nao duplica — ela e o `defeito`, este e a `medicao` de um dos itens que ela
mesma pede. Encontrado tambem o par `OP-170`/`OP-186`, que e a mesma forma (achado aberto cuja
medicao de sustentacao mudou depois) e confirma que registrar a remedicao e o rito usado aqui,
nao invencao desta rodada. Nenhuma oportunidade existente afirma que a montagem de ferramentas
`.js` ja tenha sido exercitada ponta a ponta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. Este registro é evidência corroborante do conserto de `OP-141`: `T-046` congelou quatro ferramentas por SHA-256, e `T-046` e `T-057` estão concluídas.**
