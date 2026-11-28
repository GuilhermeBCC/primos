---
id: T-313
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-313
estado_operacional: criada
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se o teste novo nao falhar contra HEAD (um teste que passa contra o defeito nao mede o defeito), ou se depois do conserto a catraca (node research/ferramentas/catraca-normativa.js) nao der PASSOU com 28 ancoras, ou se npm test ou npm run research:preflight reprovarem por causa da mudanca, ou se sub-orq-a e orq-a deixarem de contar como duas linhagens distintas.
criado_em: 2026-11-28T22:54:35.059Z
atualizado_em: 2026-11-28T22:54:35.059Z
---

# T-313 — rotuloDe nao normaliza acento: Critico com acento e sub-critico contam como linhagem no quorum de nivel 3

## Objetivo

`rotuloDe` em `research/ferramentas/catraca-normativa.js` faz so trim e minusculas; um rotulo `Critico` com acento ou `sub-critico` conta como linhagem propria no quorum de nivel 3 em vez de cair em `nomeDePapel` (medido por `sub-orq-b` em `RC-T-312` achado 1, script de borda no scratchpad dele; leitura minha do parecer, nao rodei).

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1030-rotulode-nao-normaliza-acento-critico-com-acento-e-sub-criti.md (OP-1030). Por que vale: Fecha uma brecha pequena de contagem; menor conserto: aplicar o mesmo `normalize("NFD")` de `linhagemDe` em `rotuloDe` e decidir se `sub-<papel>` conta. O filtro nunca foi a barreira (a independencia de contexto, `DEC-014`, nenhum codigo confere), por isso e menor, nao bloqueante. Custo estimado pela oportunidade: Uma linha em `rotuloDe` e um caso em `research/testes/linhagem-rotulo.test.js`; toca arquivo de nivel 3, entao exige tres linhagens. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se o teste novo nao falhar contra HEAD (um teste que passa contra o defeito nao mede o defeito), ou se depois do conserto a catraca (node research/ferramentas/catraca-normativa.js) nao der PASSOU com 28 ancoras, ou se npm test ou npm run research:preflight reprovarem por causa da mudanca, ou se sub-orq-a e orq-a deixarem de contar como duas linhagens distintas. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
