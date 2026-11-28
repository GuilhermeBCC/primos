---
id: T-309
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-309
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se tarefas.js create ja aceitar --oportunidade e mover a OP (medir por teste numa copia), caso em que a entrega vira nota. Falha se o diff, aplicado numa copia, quebrar teste existente de node test/run.js.
criado_em: 2026-11-28T02:11:08.198Z
atualizado_em: 2026-11-28T02:37:10.129Z
---

# T-309 — tarefas.js create aceita --oportunidade OP-NNN, grava o vinculo no evento tarefa.criada e move a OP aberta/aceita para em_tarefa com rastro (parte (b) da Z-109, decisao do dono 2026-11-27)

## Objetivo

(1) Entregar diff de research/ferramentas/tarefas.js: createTask le --oportunidade OP-NNN; recusa id fora do formato, OP inexistente, OP fora de aberta/aceita, e OP ja com outra tarefa em curso; grava oportunidade no payload do evento tarefa.criada; move a OP para em_tarefa com a mesma marca e a mesma linha de historico que planejar.js marcarEmTarefa (linhas 415+) escreve, de preferencia reutilizando uma unica funcao (por exemplo exportada de oportunidades.js ou de planejar.js) em vez de duplicar o texto, porque terceiros leem o prefixo Aceita pelo planejador em e o rastro Encaminhada para T-NNN (comentario Z-060). Sem --oportunidade, create segue como hoje. Decidir e declarar o que acontece se a escrita na OP falhar depois de a tarefa existir (ordem dos dois atos; preferir conferir tudo antes de escrever qualquer coisa). (2) Teste novo em research/testes/ cobrindo: aberta e aceita viram em_tarefa com o vinculo no evento; recusas (formato, inexistente, em_tarefa, encerrada, recusada, sem_desfecho) sem criar tarefa nem tocar a OP; create sem --oportunidade inalterado. (3) Diff de texto: nota datada em research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md secao 6d/6e registrando a decisao do dono (tarefas.js passa a escrever em research/oportunidades/ so neste ato, criacao com --oportunidade), e ajuste do protocolo oportunidades.md secao 5 e do comentario/mensagem de uso de tarefas.js. (4) Dizer se planejar.js --criar deve passar a usar o mesmo caminho, sem executar se for mais que trocar a chamada.

## Instrucoes

Decisao do dono (Guilherme) em chat 2026-11-27, texto literal: Sim, ligar OP à tarefa, respondendo a pergunta se decidia agora a parte (b) da Z-109 (tarefas.js create --oportunidade), que DEC-006 secao 6d/6e deixava aberta como acoplamento novo tarefas.js -> research/oportunidades/. A decisao autoriza esse acoplamento so para este ato. Nao decide o gancho de saida (quem move em_tarefa ao concluir, 6d) nem a faixa falhou/cancelada (6b). Contexto: research/zeladoria/Z-109-*.md, research/tarefas/T-308/ (molde recente), research/ferramentas/planejar.js marcarEmTarefa, research/ferramentas/oportunidades.js aceitarOportunidade. Verificar se tarefas.js esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71); se estiver, declarar e seguir o quorum que a catraca exigir. Entregar diffs na outbox, nao editar no lugar; quem instala e o revisor-integrador. Rodar node test/run.js < /dev/null com o diff numa copia (git archive HEAD; git -c core.autocrlf=false apply) e relatar contagens. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.
