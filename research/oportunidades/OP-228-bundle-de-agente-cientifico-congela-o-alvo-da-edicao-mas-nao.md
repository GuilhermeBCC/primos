---
id: OP-228
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-073
papel_alvo: montador-contexto
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-073/bundle/arquivos/research/ferramentas/retrospectiva.js@a0f8f83fa3dd
  - research/tarefas/T-073/bundle/instrucoes.md@403988ab550a
  - research/tarefas/T-073/bundle/papel.md@e0939989d830
atualizado_em: 2026-08-28
---

# OP-228 — bundle de agente-cientifico congela o alvo da edicao mas nao o contrato da cadeia de eventos: raiz sintetica com eventos posicionados no tempo fica inconstruivel sem eventHash de tarefas.js

## Oportunidade

O bundle de `agente-cientifico` congela o alvo da edicao mas nao o contrato da cadeia
de eventos, e por isso toda tarefa que precise de uma raiz de tarefas sintetica com
eventos posicionados no tempo fica sem meio autorizado de construi-la.

## Por que vale

Medido em T-073: para reproduzir a condicao pre-registrada fora de `research/tarefas/`
era preciso uma raiz com passagens longas em `criada`. Escrever o evento a mao e recusado
com `Hash invalido no evento 1`, e reencadear a cadeia exige `eventHash`, cujo contrato
vive em `tarefas.js` — excluido do bundle por decisao registrada no evento 000004 de T-073.
O executor contornou movendo o relogio por `medir({ agora })`, parametro que
`retrospectiva.js` expoe na linha 286. O contorno e acidental: a proxima tarefa cujo alvo
NAO exponha relogio bate no mesmo limite e nao tera saida, e o custo aparece so depois do
bundle congelado, quando o executor ja nao pode pedir fonte nova.

O ganho e o montador saber que "fixture sintetica" implica congelar o contrato da cadeia
de eventos, e nao so o arquivo que sera editado. O que se perde ao nao fazer: controles
ponta a ponta viram inconstruiveis por acidente de bundle, e o executor entrega com uma
escala a menos sem que isso apareca como decisao de ninguem.

## Custo estimado

Baixo. Uma linha na regra de montagem de `montador-contexto.md`: quando as instrucoes
pedirem fixture sintetica de tarefas, congelar tambem a ferramenta que produz e valida a
cadeia de eventos. Nao exige mudanca de codigo.

## Critério de morte

Se, depois da mudanca, um bundle de `agente-cientifico` cujas `instrucoes.md` pedirem
fixture sintetica de tarefas for congelado SEM a ferramenta da cadeia de eventos, a tarefa
derivada falhou.

## Busca de duplicata

Buscado por termo exato `eventHash`, `fixture`, `raiz sintetica` e `cadeia de eventos` em
`research/oportunidades/`. OP-143 (ponteiro de `bundle/papel.md`) e vizinha mas mede outra
coisa: la o bundle traz um ponteiro no lugar do documento; aqui o bundle nao traz o
documento nenhum. Nada encontrado que meca a exclusao do contrato de eventos.

## Decisão

Encerrada em 2026-08-28 como absorvida pelo fechamento transitivo implementado em `OP-394`.
`retrospectiva.js` requer `tarefas.js`; portanto, congelar a ferramenta alvo leva também o
contrato da cadeia de eventos. A regressão de `OP-394` passou a congelar e carregar
`retrospectiva.js`, conferir a presença de `eventHash` na cópia isolada de `tarefas.js` e
produzir um hash de evento válido sem consultar a árvore viva.
