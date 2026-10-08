---
id: OP-863
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-200 (parecer de merito de agente-3, 2026-10-07)
papel_alvo: diretor
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# OP-863 — ciclo-tarefa.md linha 22 diz que em_revisao vai direto a falhou e que merito reprovado encerra na hora, o mesmo texto que a copia de T-200 tira do comentario de NEXT; instalada a copia, o protocolo prescreve ao juiz de em_revisao um terminal que a maquina lhe recusa

## Oportunidade

`research/governanca/protocolos/ciclo-tarefa.md:22-23` diz que `em_revisao` vai direto a `falhou` porque merito reprovado encerra na hora; a copia de T-200 tira exatamente essa justificativa do comentario de `NEXT.em_revisao.add("falhou")` e passa a recusar `falhou` a quem abriu ou fechou `em_revisao` (`QUORUM_INSUFICIENTE`). Falseavel: se, quando a copia for instalada, o protocolo ja nao prescrever o fechamento direto de merito reprovado a partir de `em_revisao`, esta OP morre.

## Por que vale

Achado por `grep -rn -E "falhou" research/governanca/FLUXO.md research/governanca/PAPEIS.md research/governanca/papeis/*.md research/governanca/DESPERTAR.md research/governanca/protocolos/*.md | grep -i -E "critic|integrador|criterio-de-morte|criterio de morte|em_revisao"` (agente-3, 2026-10-07): a unica linha que liga `em_revisao` a `falhou` como rota normal e `ciclo-tarefa.md:22`. E a mesma classe que OP-362 e OP-783 (a) fecharam no briefing: norma prescrevendo ato que a maquina recusa. A entrega de T-200 declarou nao ter conferido protocolos (RES-T-200 secao 4, item b) e o bundle os excluiu no perfil normativo automatico (`bundle/prova-contexto.md`, Exclusoes, linha 1). Quem ler so o protocolo depois da instalacao tenta um terminal que recebe `QUORUM_INSUFICIENTE`.

## Custo estimado

Duas linhas de texto num protocolo de `research/governanca/`, que esta sob a catraca normativa de nivel 2; tem de entrar junto com a instalacao da copia de T-200, nao antes (antes, o protocolo descreve corretamente a maquina viva).

## Critério de morte

A tarefa derivada falha se, depois dela e com a copia de T-200 instalada, `ciclo-tarefa.md` (ou outro texto de `research/governanca/`) ainda prescrever `em_revisao -> falhou` como encerramento de merito reprovado por quem julga o merito; ou se o texto for trocado antes da instalacao, descrevendo uma maquina que ainda nao existe.

## Busca de duplicata

`grep -l -E "encerra na hora" research/oportunidades/*.md` (sem logs): OP-639 e OP-783, que citam a frase no comentario de `NEXT` de `tarefas.js`, nao no protocolo; `grep -l -E "ciclo-tarefa" research/oportunidades/*.md`: OP-035, OP-036, OP-046, OP-101, OP-235, OP-250 — so os nomes foram lidos; nenhum nomeia `em_revisao -> falhou` no titulo. Controle positivo: a busca por `encerra na hora` reencontrou OP-639, cujo corpo cita a frase (linha 48).

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
