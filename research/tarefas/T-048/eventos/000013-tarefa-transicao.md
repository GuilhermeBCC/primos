---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-25T17:51:47.738Z
atualizado_em: 2026-08-25T17:51:47.738Z
id: 02e7cfbe-e7e7-431b-835f-3d674110fd97
evento_id: 02e7cfbe-e7e7-431b-835f-3d674110fd97
tarefa_id: T-048
sequencia: 13
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-25T17:51:47.738Z
hash_anterior: 235d062c775d3589bcc865d69a503004f937d33c671b2ae3967e01da6eb46355
hash: 2e8dc04343012f003f593d50da0fc04ea267ce8c9ddad38595486e77db56c7ce
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix: defeito formal na outbox, itens 5 (consistencia) e 7 (linguagem epistemologica) da ordem de verificacao do revisor-integrador. Conferi por medicao minha, nao herdei do parecer. (1) outbox/resultado.md:38-45 afirma 'A allowlist nao pode ser conferida pela ferramenta' e atribui a OP-179; rodei agora 'node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-048/bundle --path <nome>' e ele aceita resultado.md, propostas.md e codigo/labs-separacao.test.js, nega PROIBIDO.md com [OUTBOX_DENIED] e barra ../../../AGENTS.md com [INVALID_PATH]; o ENOENT relatado veio de passar a pasta da tarefa onde montar-contexto.js:522 espera o bundle, logo e erro de chamada e nao defeito do validador. Texto certo: o do Menor conserto 1 de RC-T-048, com OP-179 como causa remota (o bundle nao diz ao executor qual caminho passar). (2) outbox/resultado.md:122 afirma 'o diretor do lab nao e um dado do sistema'; labs.js:203 grava papel: campos.ator || 'diretor', entao --ator entra no registro e o que falta e coluna propria, nao o dado. Texto certo: 'nao existe lugar correto para le-lo, a identidade aterrissa na coluna papel, que e o defeito que M4 mede'. A mesma frase esta em outbox/propostas.md:18 e sustenta a ordem proposta 1 antes da 2. (3) outbox/resultado.md:9 declara estado_execucao: passou e :61 diz que o criterio dispara, sem reconciliar: falta na secao 6 a linha de que o criterio pre-registrado julga a tarefa derivada, hoje T-111. (4) outbox/resultado.md:258 diz 'duas bancadas independentes' e as duas execucoes compartilham tecnica; trocar por 'leitura do fonte (secao 3) e execucao (secoes 4 e 5)'. Nenhuma re-execucao e nenhuma medicao muda. O que passou: bundle integro (4 digests de prova-contexto.md conferidos), outbox com exatamente os 3 nomes de bundle/outbox/MANIFESTO.md, parecer RC-T-048 presente, de agente-2, aberto e nao bloqueante, propostas ja confirmadas em T-110, T-111 e OP-391 a OP-395, preflight PASSOU 3821 documentos. Nao rebaixei nem reclassifiquei o parecer.
ator: agente-3
outbox_sha256: 6a0f2f861e55fe6f735c1419d292b51147c33c1c268afdd3318a8f1260bcd255
---

# Evento 000013 — tarefa.transicao

## Motivo

return_for_formal_fix: defeito formal na outbox, itens 5 (consistencia) e 7 (linguagem epistemologica) da ordem de verificacao do revisor-integrador. Conferi por medicao minha, nao herdei do parecer. (1) outbox/resultado.md:38-45 afirma 'A allowlist nao pode ser conferida pela ferramenta' e atribui a OP-179; rodei agora 'node research/ferramentas/montar-contexto.js validate-outbox --bundle research/tarefas/T-048/bundle --path <nome>' e ele aceita resultado.md, propostas.md e codigo/labs-separacao.test.js, nega PROIBIDO.md com [OUTBOX_DENIED] e barra ../../../AGENTS.md com [INVALID_PATH]; o ENOENT relatado veio de passar a pasta da tarefa onde montar-contexto.js:522 espera o bundle, logo e erro de chamada e nao defeito do validador. Texto certo: o do Menor conserto 1 de RC-T-048, com OP-179 como causa remota (o bundle nao diz ao executor qual caminho passar). (2) outbox/resultado.md:122 afirma 'o diretor do lab nao e um dado do sistema'; labs.js:203 grava papel: campos.ator || 'diretor', entao --ator entra no registro e o que falta e coluna propria, nao o dado. Texto certo: 'nao existe lugar correto para le-lo, a identidade aterrissa na coluna papel, que e o defeito que M4 mede'. A mesma frase esta em outbox/propostas.md:18 e sustenta a ordem proposta 1 antes da 2. (3) outbox/resultado.md:9 declara estado_execucao: passou e :61 diz que o criterio dispara, sem reconciliar: falta na secao 6 a linha de que o criterio pre-registrado julga a tarefa derivada, hoje T-111. (4) outbox/resultado.md:258 diz 'duas bancadas independentes' e as duas execucoes compartilham tecnica; trocar por 'leitura do fonte (secao 3) e execucao (secoes 4 e 5)'. Nenhuma re-execucao e nenhuma medicao muda. O que passou: bundle integro (4 digests de prova-contexto.md conferidos), outbox com exatamente os 3 nomes de bundle/outbox/MANIFESTO.md, parecer RC-T-048 presente, de agente-2, aberto e nao bloqueante, propostas ja confirmadas em T-110, T-111 e OP-391 a OP-395, preflight PASSOU 3821 documentos. Nao rebaixei nem reclassifiquei o parecer.
