---
id: T-308
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-308
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: Morre se ja existir comando que escreve estado: aceita (grep por aceita como escrita de estado em research/ferramentas/, com controle positivo), caso em que a entrega vira nota apontando o comando. Falha se o diff, aplicado numa copia, quebrar teste existente de node test/run.js.
criado_em: 2026-11-27T22:48:37.941Z
atualizado_em: 2026-11-27T23:08:48.507Z
---

# T-308 — oportunidades.js ganha subcomando aceitar (aberta->aceita com rastro, so planejador), parte (a) da Z-109

## Objetivo

(1) Entregar diff de research/ferramentas/oportunidades.js com subcomando aceitar --id OP-NNN --motivo M --papel planejador, no molde de sem-desfecho: recusa se a OP nao estiver aberta, recusa sem --motivo, recusa --papel diferente de planejador (rotulo declarado, comparado como texto, como encerrar faz desde T-307), recusa com parecer bloqueante aberto se encerrar recusa; escreve estado: aceita, atualizado_em e a linha do .log.md no mesmo ato; mensagem de uso atualizada. (2) Teste novo em research/testes/ cobrindo: aberta aceita com planejador; recusa de aceita, em_tarefa, sem_desfecho, recusada, encerrada; recusa sem motivo; recusa com outro papel. (3) Diff de texto para research/governanca/protocolos/oportunidades.md secao 5 e, se couber, research/governanca/papeis/planejador.md, dizendo que aberta->aceita se faz por oportunidades.js aceitar. Fora de escopo: parte (b) da Z-109 (tarefas.js create --oportunidade), porque DEC-006 secao 6d/6e a marca como decisao aberta do dono; so registrar isso no resultado.

## Instrucoes

Ordem do dono (Guilherme) em chat 2026-11-27: Fazer Z-109. Contexto: research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md, research/oportunidades/OP-1018-*.md (Decisao, leitura C), research/ferramentas/oportunidades.js (sem-desfecho por volta da linha 500 e 656; encerrar e ORIGENS_QUE_ENCERRAM na 372), research/testes/operacao.test.js (teste T-307 como molde). Entregar diffs na outbox, nao editar a ferramenta nem o protocolo no lugar; quem instala e o revisor-integrador. Rodar a suite com o diff aplicado numa copia e relatar contagens com o comando. oportunidades.js nao e nivel 3. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.
