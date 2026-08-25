---
id: T-111
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-111
estado_operacional: cancelada
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: rodar `node --test research/tarefas/T-048/outbox/codigo/labs-separacao.test.js`: se qualquer um dos dois blocos "criterio de morte" seguir vermelho, ou se o bloco "segundo ator distinto encerra" virar vermelho, a tarefa falhou.
criado_em: 2026-08-25T10:30:47.440Z
atualizado_em: 2026-08-25T16:25:08.776Z
---

# T-111 — encerrar lab exige segundo ator, distinto do diretor

## Objetivo

`labs.js encerrar` recusa quando `--ator` e ausente ou igual ao diretor registrado do lab, e segue aceitando quando o ator e distinto.

## Instrucoes

Proposta pelo executor de T-048, confirmada por agente-2. Motivo declarado: RES-T-048 secao 4.2 rodou o criterio pre-registrado e a transicao foi aceita — `agente-1` dirigiu (historico entrada 4) e o mesmo `agente-1` encerrou como `abandonada` (entrada 5), `exit=0`. A secao 4.3 mostra que quatro identidades diferentes, inclusive nenhuma e uma inexistente, produzem o mesmo encerramento, enquanto tres controles do mesmo comando recusam corretamente — a lacuna e especifica, nao e ausencia geral de validacao. A sonda ja existe e ja esta vermelha; esta tarefa e liga-la ao `npm test` junto com o conserto. CRITERIO DE MORTE: rodar `node --test research/tarefas/T-048/outbox/codigo/labs-separacao.test.js`: se qualquer um dos dois blocos "criterio de morte" seguir vermelho, ou se o bloco "segundo ator distinto encerra" virar vermelho, a tarefa falhou. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
