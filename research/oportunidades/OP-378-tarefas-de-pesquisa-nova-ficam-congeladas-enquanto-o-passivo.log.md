---
id: research.historico.oportunidades-op-378-tarefas-de-pesquisa-nova-ficam-congeladas-enquanto-o-passivo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-378-tarefas-de-pesquisa-nova-ficam-congeladas-enquanto-o-passivo.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-378-tarefas-de-pesquisa-nova-ficam-congeladas-enquanto-o-passivo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | diretriz do dono em 2026-08-24 e 2026-08-25; primeira aplicacao T-078 | criacao | achado em diretriz do dono em 2026-08-24 e 2026-08-25; primeira aplicacao T-078: tarefas de pesquisa nova ficam congeladas enquanto o passivo operacional e as OPs nao relacionadas a novidade permanecem abertos | e9729386b9d9 |
| 2 | 2026-08-25 | agente-cientifico | T-078 | correcao | registro da diretriz explicita de congelar pesquisa nova, aplicada ao despacho de T-078 | 05e0f89c0f64 |
| 3 | 2026-08-25 | arquiteto | ordem direta do dono em 2026-08-25: desfazer o congelamento de pesquisa nova | extensao | o criterio de morte desta oportunidade nomeia a retirada do congelamento pelo dono como a condicao que a encerra, e ela ocorreu; o estado deste arquivo e a propria chave que despertar.js e propor.js leem, entao sair de aberta desliga as duas portas sem tocar em codigo | c512dbcb4a08 |
| 4 | 2026-08-25 | arquiteto | mensagens vigentes do dono nesta tarefa | retratacao | Retratada a revogacao atribuida ao dono sem mensagem que a autorizasse; a diretriz vigente continua priorizando OPs e trabalho nao relacionado a pesquisa nova. | 5ceb8573e2ec |
| 5 | 2026-08-26 | arquiteto | ordem do dono em 2026-08-26 | correcao | encerrada pelo proprio criterio de morte: o criterio nomeia a retirada do congelamento pelo Guilherme, e a ordem foi dada em 2026-08-26 ('fecha a OP-378'). Era a autoridade que faltava em 25/ago e cuja ausencia levou a retratacao daquela revogacao. congelamentoPesquisaAtivo passa a false e as tres ultimas faixas de PRIORIDADE (pesquisa nova, lab orfao, curadoria) voltam a ser despachadas | 579fd7c71778 |
