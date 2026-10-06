---
id: OP-766
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-191: apos montar-contexto.js build totalBytes 893254, fontes incluem OP-751 e OP-752 mas nao acervo research/oportunidades nem package.json; papel agente-cientifico proibe leitura fora do bundle e escrita fora da outbox apos congelamento
papel_alvo: diretor
criado_em: 2026-09-23
atualizado_em: 2026-10-06
---

# OP-766 — T-191: bundle congelado omite corpus e ambiente de teste exigidos pelo criterio de morte

## Oportunidade

O bundle de T-191 foi congelado com `montar-contexto.js build` (`totalBytes` 893254, `unresolvedReferences` vazio), mas não incorpora o acervo `research/oportunidades/` nem o ambiente de `npm test`; a execução é restrita ao bundle, e o critério de morte exige medir o acervo no momento da instalação e rodar a suíte depois dela. O objetivo ainda exige editar arquivos vivos em `research/ferramentas/`, enquanto o papel só autoriza escrita na `outbox/`.

## Por que vale

Sem decomposição do trabalho em artefato de implementação, instalação por ator autorizado e verificação no ambiente vivo, a tarefa seria classificada como entregue sem satisfazer seu próprio critério de morte. O controle negativo `OP-752` está no bundle, mas dois exemplos não substituem o denominador do acervo.

## Custo estimado

Reescopo curto pelo diretor; a medição integral depende de acesso ao acervo vivo, e a instalação depende de um papel autorizado a escrever nos consumidores.

## Critério de morte

Falha se a rota reescopada ainda não puder executar, com comando e saída registrados, a fórmula de alcance de `RE_B2` no acervo do dia, o controle negativo `OP-751 -> T-050` e `npm test` após a instalação.

## Busca de duplicata

`rg -n '^## research/oportunidades/OP-75[12]' research/tarefas/T-191/bundle/contexto.md` encontrou somente os dois controles incorporados; a leitura de `bundle/prova-contexto.md` e `bundle/instrucoes.md` documenta o limite da montagem. Não foi feita busca exaustiva por oportunidades duplicadas depois do congelamento.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa nova**: o bundle congelado de `T-191` nao alcanca o acervo nem o ambiente de `npm test` que o criterio de morte dela exige, e o conserto é **reescopo de `T-191`** pelo `diretor` (`papel_alvo` desta oportunidade). `T-191` está `bloqueada` (`listTasks` em 2026-09-24); criar outra tarefa para o mesmo objeto duplicaria tarefa viva. Esta oportunidade continua sendo a causa do bloqueio de `T-191` e por isso **não** é recusada: recusar derrubaria a causa sem que nada tivesse mudado.

Seis perguntas: (1) vivo; (2) morte observável, escrita no escopo da tarefa reescopada; (3) —; (4) sem duplicata viva além da própria `T-191`; (5) ato nomeado (reescopo); (6) cabe depois de fatiada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
