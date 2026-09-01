---
id: OP-226
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-047, integracao, achado 2 de RC-T-047
papel_alvo: planejador
criado_em: 2026-08-19
medido_em:
  - research/tarefas/T-047/bundle/arquivos/research/ferramentas/retrospectiva.js@a0f8f83fa3dd
  - research/tarefas/T-047/bundle/arquivos/research/ferramentas/tarefas.js@6b169d230933
  - research/tarefas/T-047/bundle/instrucoes.md@11ee3b184fca
atualizado_em: 2026-08-31
---

# OP-226 — criterio_de_morte da oportunidade e copiado verbatim para a tarefa derivada e chega com o sinal invertido: T-047 mede o defeito e o criterio herdado de OP-055 mede o conserto, entao a tarefa teria falhado exatamente ao demonstrar o que prometia; a reconciliacao ficou so na prosa de bundle/instrucoes.md item 4, que tarefas.js nao le e o integrador nao ve no front matter

## Oportunidade

O `criterio_de_morte` de uma oportunidade e transportado sem adaptacao para o front matter
da tarefa derivada, e quando a oportunidade descreve o *conserto* enquanto a tarefa derivada
apenas *mede o defeito*, o criterio chega com o sinal invertido — a tarefa passa a ter
registrado, como condicao de morte, exatamente o resultado que a confirma.

## Por que vale

Medido em T-047. `OP-055` registra: *"se NENHUM achado nomear o gargalo `criada` ..., a
tarefa derivada falhou"* — criterio de quem conserta o alarme. `research/tarefas/T-047/tarefa.md`
carrega esse texto verbatim no campo `criterio_de_morte`, mas T-047 foi escopada para **medir**
se o alarme ve o gargalo. O resultado medido foi "nenhum achado nomeia `criada`" (RES-T-047
secao 6, duas medicoes independentes), isto e, a demonstracao do defeito — e sob o criterio
gravado no front matter isso seria a morte da tarefa.

A reconciliacao existe, mas so em prosa: `bundle/instrucoes.md`, ordem de medicao item 4, diz
que o criterio de OP-055 mede a tarefa derivada do conserto. O executor declarou a distincao
(RES-T-047 secao 6) em vez de reescrever o criterio, e o `revisor-critico` a decidiu por
ruling (RC-T-047, "Ruling sobre a distincao que a secao 6 deixou para mim"). Funcionou, e
funcionou por conduta de tres agentes, nao por mecanismo: `tarefas.js` nao le
`bundle/instrucoes.md`, e o integrador le o front matter. A proxima tarefa de medicao derivada
de uma oportunidade de conserto reencena o mesmo impasse, e nada garante que o proximo executor
declare a distincao em vez de forcar o criterio.

Perde-se, ao nao corrigir: um criterio pre-registrado que mede a tarefa errada e um
pre-registro sem funcao — a garantia de nao ajustar a regua depois de ver o resultado
esta ancorada num documento que registra o sinal oposto.

## Custo estimado

Pequeno, se a saida for de processo: exigir que quem cria a tarefa derivada reescreva o
criterio no escopo dela (medir ou consertar), ou registre por que o herdou intacto. Medio se a
saida for de codigo: `tarefas.js:216` grava o campo e `tarefas.js:573` o carimba no evento de
criacao, mas nada compara o escopo da tarefa com o escopo do criterio, e nao ha hoje campo que
distinga "criterio da tarefa de medicao" de "criterio da tarefa de conserto".

## Critério de morte

Varrer as tarefas vivas e concluidas cujo `criterio_de_morte` foi herdado de uma oportunidade
e conferir, uma a uma, se o criterio mede o escopo da tarefa. Se T-047 for a unica instancia em
que o sinal esta invertido, o defeito e incidente isolado e a tarefa derivada falhou — nao ha
padrao a consertar.

## Busca de duplicata

`grep -rn 'criterio_de_morte' research/oportunidades/` e leitura dos titulos das 225
oportunidades abertas: `OP-138` cobre truncamento de campo de proposta (outro mecanismo, o campo
chega cortado e nao invertido); `OP-223` cobre o diagnostico de OP-055 sobre o mecanismo do
gargalo, nao o criterio; `OP-224` e `OP-225` cobrem limiar e grandeza de `retrospectiva.js`.
Nenhuma registra transporte de criterio entre oportunidade e tarefa derivada. RC-T-047 registrou
o achado no parecer mas explicitamente **nao** o transformou em achado contra a entrega, e o
achado ficou sem rota para fora da pasta — este documento e essa rota.

## Decisão

**Encerrada em 2026-08-31.** Consertado pela saida de processo (custo estimado, opcao barata): item 2 da secao 2 de research/governanca/papeis/planejador.md ganhou paragrafo exigindo que quem cria tarefa derivada confira se o criterio_de_morte herdado mede o escopo da TAREFA (medir vs consertar), nao o escopo da oportunidade de origem -- reescrever ou registrar por que herdou intacto. Nao optei pela saida de codigo (tarefas.js comparar escopos automaticamente), que o proprio custo estimado descreve como 'medio' e decisao de arquitetura. Historico registrado.
