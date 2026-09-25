---
id: T-197
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-197
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: a tarefa falha se, depois da edicao: (1) o bloco de citacao de research/governanca/DEC-008-piloto-de-frente-cientifica.md (hoje linha 20) continuar exibindo como fala do dono texto que nao aparece em entrada role: user do transcript ~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl, conferido por comando cuja saida vai colada na entrega; (2) qualquer byte de DEC-008 fora do trecho da citacao e do paragrafo que a enquadra mudar, em particular os parametros do piloto e a secao 8 (conferir por diff); (3) a troca nao ficar registrada no DEC-008.log.md com o motivo e a medicao; (4) no passo 0 a medicao de Z-067 nao reproduzir, isto e, existir entrada role: user anterior a 2026-09-08T13:28:16.761Z com a frase citada: nesse caso a tarefa entrega o negativo e nao edita nada
criado_em: 2026-09-23T19:17:22.720Z
atualizado_em: 2026-09-25T01:44:09.802Z
---

# T-197 — trocar em DEC-008 a citacao atribuida ao dono pelo verbatim real (OP-682)

## Objetivo

Substituir, na linha 20 de DEC-008, a frase exibida como verbatim do dono e escrita pelo assistente (medicao de Z-067) pela fala real do dono no transcript, sem alterar nenhum item decidido, ou entregar o negativo se a medicao nao reproduzir (OP-682).

## Instrucoes

Origem research/oportunidades/OP-682-dec-008-exibe-como-verbatim-do-dono-uma-frase-escrita-pelo-as.md (defeito, promovido de research/zeladoria/Z-067-dec-008-apresenta-como-verbatim-do-dono-uma-frase-que-e-refo.md, que traz os dois comandos node -e da medicao e o menor conserto palavra por palavra). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. DEFEITO. DEC-008 linha 20 exibe em bloco de citacao, como fala do dono, uma frase que pela medicao de Z-067 foi escrita pelo assistente num tool_use Write as 2026-09-08T13:28:16.761Z; a fala real do dono, as 13:24:28.503Z, e outra. AGENTS.md 2.1 atribui toda autoria ao dono e proibe o agente de assumir ou fabricar a voz dele; um verbatim fabricado numa DEC viva e o mesmo defeito em forma de citacao. O planejador conferiu em 2026-09-23 que o transcript existe (ls, 2108030 B) e que a linha 20 de DEC-008 tem hoje o texto citado (sed -n 18,22p). O QUE FAZER. (0) Reproduzir a medicao de Z-067 com os comandos dela, colando a saida com hora em UTC. (1) Se reproduzir: trocar o bloco de citacao pelo verbatim real do dono, com o horario, e acrescentar uma linha de prosa que diga que a formulacao anterior era parafrase do assistente, sem mudar o que foi decidido. (2) Registrar no DEC-008.log.md pelo protocolo de historico (npm run research:historico), com o motivo. (3) Conferir por diff que nada fora do trecho mudou. NAO FACA. Nao mudar nenhum item decidido por DEC-008, parametro do piloto nem a secao 8. Nao editar outras DEC-*, AGENTS.md, piloto-frente-admitida.md nem T-174/T-175. Nao interpretar o que o dono quis alem do verbatim. Nao copiar trecho do transcript alem das duas falas necessarias. Nao escrever wikilink literal de exemplo sem crase. NAO promover claim. CRITERIO DE MORTE: a tarefa falha se, depois da edicao: (1) o bloco de citacao de research/governanca/DEC-008-piloto-de-frente-cientifica.md (hoje linha 20) continuar exibindo como fala do dono texto que nao aparece em entrada role: user do transcript ~/.claude/projects/C--Users-guilh-projects-javascript-primos/c262a384-2ab0-4673-9556-b6a368101409.jsonl, conferido por comando cuja saida vai colada na entrega; (2) qualquer byte de DEC-008 fora do trecho da citacao e do paragrafo que a enquadra mudar, em particular os parametros do piloto e a secao 8 (conferir por diff); (3) a troca nao ficar registrada no DEC-008.log.md com o motivo e a medicao; (4) no passo 0 a medicao de Z-067 nao reproduzir, isto e, existir entrada role: user anterior a 2026-09-08T13:28:16.761Z com a frase citada: nesse caso a tarefa entrega o negativo e nao edita nada Criterio de aceitacao: a citacao exibida em DEC-008 e verbatim do dono conferido por comando, o diff mostra so o trecho, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.
