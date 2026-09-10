---
id: OP-535
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-134, proposta 3 do executor, confirmada por agente-3
papel_alvo: planejador
criado_em: 2026-08-31
atualizado_em: 2026-09-10
---

# OP-535 — o ramo (a) do criterio de morte de T-134 nunca teve poder discriminante: plan_found em C-081 seria obtivel porque o veredito e invariante ao conteudo declarado

## Oportunidade

`T-134` declarou `C-081` como controle negativo cujo `plan_found` faria a tarefa falhar (ramo
(a) do critério de morte). A própria medição de `T-134` mostrou que o veredito do harness é
invariante ao conteúdo declarado (`research/tarefas/T-134/outbox/resultado.md:40-41`, trocar a
fórmula verdadeira por uma inventada devolveu `plan_found` idêntico) — logo `plan_found` em
`C-081` também teria sido obtível, e o ramo (a) nunca teve o poder discriminante que a tarefa
lhe atribuiu.

## Por que vale

Quem escreveu `T-134` foi o próprio executor, no mesmo dia — o defeito é de **formulação**, não
de execução, a mesma classe que a retrospectiva já contabiliza em "morreram sem chegar a
testar". `research/tarefas/T-134/outbox/resultado.md:114` já registra isso na própria entrega
(*"o ramo (a) foi mal formulado por mim e digo isso em vez de colher o crédito"*), e `RC-T-126`
mediu a causa raiz: o harness compara estrutura, não sentido, então nenhum controle que dependa
do CONTEÚDO do enunciado discrimina nada nele. Registrar isso como lição é o que impede o
próximo lote de nascer com o mesmo controle que não controla.

## Custo estimado

Não se aplica — é registro do próprio executor sobre a própria formulação, já verificado contra
a saída real de `T-134`.

## Critério de morte

Não se aplica — é `registro`, não `pesquisa`.

## Busca de duplicata

Origem: proposta 3 do executor em `research/tarefas/T-134/outbox/propostas.md`, encaminhada por
`agente-3` em 2026-08-31. É o mesmo diagnóstico estrutural de `RC-T-126` (o harness é invariante
ao conteúdo declarado) aplicado retroativamente à formulação do critério de morte de `T-134`;
não duplica `OP-536` (degrau de conferência de sentido) nem a tarefa `T-137` (corrigir a seção
Controles do dossiê de `C-074`) — as duas atacam o mecanismo, esta documenta o efeito sobre um
critério de morte já escrito e encerrado.

## Decisão

**Aceita em 2026-09-01.** Achado correto e reconfirmado lendo `T-134/outbox/resultado.md`: o
ramo (a) de fato não tinha poder discriminante, pelo mesmo motivo estrutural que `RC-T-126`
mediu (o harness compara forma, não sentido). Não há artefato para consertar — `tarefa.md` de
`T-134` é registro histórico encerrado e não se reescreve, e o mecanismo em si (o motor do
harness) já tem tarefa própria não selecionada nesta rodada (`fazer o motor CONFERIR a citação`,
proposta 1 de `T-134`, recusada pelo revisor). O que esta OP compra é a lição ficar escrita para
quem formular o próximo critério de morte que dependa do harness: um controle negativo só
discrimina se o motor puder, em princípio, distinguir o caso verdadeiro do falso — o que hoje
ele não faz.
