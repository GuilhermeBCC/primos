---
id: OP-133
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-044 (proposta do executor agente-3, confirmada por agente-2 em revisao critica)
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/tarefas/T-044/bundle/arquivos/obsidian/brain/README.md@1d12a42a41eb
  - research/tarefas/T-044/bundle/instrucoes.md@05b15f25d19d
atualizado_em: 2026-08-31
---

# OP-133 — a terceira causa de R-06 fala de um artefato que o bundle nao contem: uma das tres causas fica nao avaliavel por construcao

## Oportunidade

Quando a montagem inclui uma **redacao** para ser julgada, mas nao o **artefato** que aquela
redacao nomeia, a tarefa nao pode julgar aquela redacao no merito — e a lacuna so aparece na
execucao, quando ja custou o bundle inteiro.

Falseavel: se o artefato de "Aceleracao" a que `README.md:207` se refere estiver no bundle de
`T-044`, ou se a §11 do briefing declarar que ele nao foi localizado, este achado morre.

## Por que vale

**Medido em `T-044` §2.3 (executor `agente-3`) e conferido em `RC-T-044` (revisor `agente-2`).**

`obsidian/brain/README.md:207` retrata *"Aceleracao obteve 5.38M primos **filtrados** nos
primeiros 10¹²"* com a causa *"contagem invalida devido a sobreposicao CRT local"* — objeto
(**candidatos sobreviventes de um filtro**) e mecanismo (**sobreposicao CRT**) distintos dos das
outras duas redacoes, que falam de `π` e de fabricacao. O briefing incluiu essa redacao e pediu
(criterio 1) que o executor dissesse sobre que objeto ela fala; o **artefato** que a produziria
nao entrou nas 41 fontes congeladas, e os dois `.cpp` presentes sao crivos segmentados com roda
`mod 30` (`sonda_rh_janela.cpp:21`, `RES[8]={1,7,11,13,17,19,23,29}`), sem estagio de candidatos
filtrados cuja sobreposicao pudesse inflar contagem.

Resultado medido: das tres causas, **uma so pode ser classificada como "nao avaliavel"**, nunca
julgada no merito — e a tarefa que existia para separar causas materialmente distintas entrega
duas julgadas e uma fora de alcance.

**O ganho concreto:** quando a montagem inclui uma redacao para julgamento, incluir tambem o
artefato que ela nomeia — ou declarar na §11 que ele nao existe / nao foi localizado, o que ja
seria medicao e ja teria fechado a terceira causa. **O que se perde ao nao fazer:** a proxima
tarefa sobre `R-06` recomeca com o mesmo buraco, e o custo de montagem se paga duas vezes para o
mesmo negativo.

## Custo estimado

Baixo no caso geral: e uma checagem na montagem — para cada redacao incluida para julgamento,
resolver o artefato que ela nomeia, e declarar quando nao resolver. Pode ficar cara quando o
artefato nomeado nao existe mais, e e justamente esse o caso em que **declarar** vale tanto
quanto incluir.

## Critério de morte

Varrer o repositorio por um artefato de "Aceleracao" com estagio de candidatos filtrados e
sobreposicao CRT sob `ponte_mat_cs`. Se existir, a montagem de `T-044` o omitiu e o conserto e de
montagem; se nao existir, a terceira causa e **insustentavel por ausencia de objeto** — e isso
tambem e resultado, que a §11 deveria ter declarado no lugar de deixar a lacuna para a execucao.

## Busca de duplicata

`grep -ril "bundle" research/oportunidades/*.md`. As mais proximas: `OP-027` — *o bundle de
`T-032` omitiu os 3 pareceres `RC-C` e as 3 entregas que o cruzamento automatico nao alcanca* —
mede omissao de documentos que o **cruzamento** deveria ter alcancado, e ja gerou a entrada de
`oportunidades` na ordem do despertar; `OP-025` mede a divergencia norma-vs-codigo sobre entidade
ausente do manifesto; `OP-043`/`OP-046` medem truncamento de `instrucoes.md`. Nenhuma mede a
relacao **redacao incluida x artefato que ela nomeia**. Nenhuma duplicata encontrada.

## Decisão

**Encerrada em 2026-08-31.** Criterio de morte por ausencia de objeto se confirma. research/tarefas/T-044/outbox/resultado.md ja declara (linha 48 e secao 2.3) que o artefato de 'Aceleracao' citado em README.md:207 nao esta no bundle e que por isso a terceira redacao de R-06 nao pode ser avaliada no merito -- e a propria oportunidade aceita essa declaracao como resolucao valida. Busca adicional agora, repo inteiro (fontes-legadas/ e research/), por 'Aceleracao'/'sobreposicao CRT'/'candidatos filtrados' fora de T-044/OP-133: nenhum artefato de aceleracao com estagio de candidatos filtrados encontrado sob pesquisas/ponte_mat_cs/ nem em nenhum outro lugar; a retratacao formal (research/evidencias/brain/R-06/retratacao.md) declara motivo 'Fabricado' e explicitamente 'classe pendente: nao ha artefato regeneravel'. Nao editei bundle/instrucoes.md secao 11 (T-044) por ser registro historico congelado da montagem -- reescreve-lo violaria a regra de nao reescrever historico; a declaracao equivalente ja existe no resultado.md, que e o lugar correto para uma leitura pos-hoc.
