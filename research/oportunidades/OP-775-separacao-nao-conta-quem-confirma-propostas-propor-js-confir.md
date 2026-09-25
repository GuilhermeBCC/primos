---
id: OP-775
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: Z-081 (zeladoria, promovido por agente-2 em 2026-09-24); achado de agente-4 em T-186
papel_alvo: diretor
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-775 — Separacao nao conta quem confirma propostas (propor.js confirmar) como juiz de merito; em T-186 o mesmo ator recebeu revisor-integrador depois de confirmar as propostas e registrar a OP que sustentou o parecer

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:833`, lido) conta como juizes de merito so quem abre ou fecha `em_revisao`; quem roda `propor.js confirmar` (ato do papel `revisor-critico`, `research/governanca/papeis/revisor-critico.md:223`, lido) fica elegivel a `revisor-integrador` da mesma tarefa. [relato: agente-4 em Z-081] em T-186 ele confirmou as propostas e registrou OP-772, codex-ator-d reservou e fechou o merito no intervalo apoiado em OP-772, e o despertar seguinte serviu `revisor-integrador` de T-186 a agente-4. Conferido por `grep -H '^ator:|^estado_anterior:' research/tarefas/T-186/eventos/00000[8-9]*.md research/tarefas/T-186/eventos/000010*.md`: os eventos 000008 (`resultado_entregue ->`) e 000009 (`em_revisao ->`) sao de codex-ator-d, e o 000010 (`em_conformidade ->`) e de agente-1 — a violacao ficou em ordem servida, nao em transicao gravada.

## Por que vale

Fecha a porta pela qual um ator influencia o merito (confirma propostas e produz a OP em que o parecer se apoia) e depois atesta a conformidade da mesma tarefa: condicoes 3 e 4 de AGENTS.md 2.5 vindo, na pratica, do mesmo ator. Sem o conserto, a separacao depende de o agente recusar a mao.

## Custo estimado

[juizo] Codigo pequeno: ler o ator de `outbox/propostas.md` ou da lease `lease/confirmacao-propostas` (`propor.js:435`, lido) e soma-lo a `juizesDeMerito`, com teste na suite. O caro e a decisao: muda a definicao operacional de "quem deu o parecer de merito" (DESPERTAR.md secao 1 nomeia so os dois degraus de `em_revisao`), e a segunda parte do conserto sugerido em Z-081 — reter a vaga de `em_revisao` para quem confirma apos `PROPOSTAS_PENDENTES` — e escolha de desenho. Por isso saiu da zeladoria (ator unico) para tarefa com quorum.

## Critério de morte

Falha se, com o conserto, algum roundtrip legitimo da suite de `research/testes/` ficar sem ator elegivel onde antes tinha, ou se um teste novo em que o confirmador pede `em_conformidade -> concluida` passar sem `QUORUM_INSUFICIENTE`.

## Busca de duplicata

`grep -ril 'propor.js confirmar|confirmacao-propostas' research/oportunidades/` achou OP-138, OP-142, OP-150, OP-212 (formato e gravacao de propostas) e OP-167, OP-185 e o agrupamento OP-241-356 (citacao incidental, pelo titulo); nenhuma trata de separacao. Z-071 (resolvida) trata de re-servir a mesma tarefa apos `PROPOSTAS_PENDENTES`, nao de impedir outro ator de reservar.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**. Defeito real (separação de juízes de mérito, condições 3 e 4 de `AGENTS.md` §2.5), com critério de morte observável em fixture, mas a própria OP diz que a segunda parte do conserto é escolha de desenho (reter a vaga de `em_revisao` para quem confirma) e que muda a definição operacional de juiz de mérito em `DESPERTAR.md` §1: é do `diretor` (`papel_alvo`). O conserto toca `tarefas.js` (`exigirSeparacao`), que está em `ARQUIVOS_ANCORADOS` — quórum de nível 3 no fechamento. A violação medida ficou em ordem servida, não em transição gravada (grep da própria OP), então não bloqueia tarefa viva.

Seis perguntas: (1) vivo por leitura + grep; (2) morte observável; (3) —; (4) sem duplicata; (5) metade nomeada, metade escolha; (6) cabe se a escolha vier feita.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
