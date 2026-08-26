---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-26T07:31:12.292Z
atualizado_em: 2026-08-26T07:31:12.292Z
id: 5fe686f7-3e22-420e-9064-9eed05ef988b
evento_id: 5fe686f7-3e22-420e-9064-9eed05ef988b
tarefa_id: T-092
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-26T07:31:12.292Z
hash_anterior: d210c2978714c79b0fb7497954d199d20b022cbe699f92852c72a26be131fc90
hash: 6512ee956de2b77096d98a4794c0771cb42afba567be44a73d2c12ca8dc069ac
estado_anterior: executando
estado_destino: resultado_entregue
motivo: entrega de T-092. Estado de execucao 'passou' e rigor R2: a fracao de divergencia entre compute_ap_fast e compute_ap e 0,084428 em p<=10^7 (56109/664579, Fase 2 de tabelas/saida_10e7.txt) contra 0,083951 em p<=10^6, diferenca 0,000477 contra a tolerancia pre-registrada de 0,01 — o criterio de morte NAO disparou. Ground truth conferido no proprio output: pi(10^4..10^7) batem com a tabela. A rota tomada desligou o oraculo dentro da Fase 2 (ORA_MAX=0) porque ele custa 514,7 s dos 538,7 s do run de 10^6 (0,955 do total); em troca a Fase 4 NAO foi medida em 10^7 e o programa imprime essa ausencia em vez de um numero — e essa lacuna declarada e a razao de R2 e nao R3. Nada aqui promove claim, arbitra C-013 nem toca OP-310, OP-288, OP-152, OP-329. A medicao e de agente-3; agente-2 montou o bundle, readquiriu a lease vencida, conferiu o digest do contexto e os 20 sha256 dos artefatos, escreveu a secao 10.1 (adendo assinado, sem alterar as secoes de agente-3) e transicionou. A secao 10.1 corrige por medicao a premissa da primeira oportunidade de outbox/propostas.md: readquirir lease vencida EXISTE ('lease.js acquire', reapExpired em lease.js:95-107, executado agora); o que nao existe e RENOVAR durante a execucao, entao o prejuizo e de uma rodada e nao inentregabilidade permanente. Quem confirmar a proposta deve confirma-la nesse escopo. Ha 5 propostas pendentes em outbox/propostas.md a decidir com 'propor.js confirmar' antes da revisao.
ator: agente-2
---

# Evento 000010 — tarefa.transicao

## Motivo

entrega de T-092. Estado de execucao 'passou' e rigor R2: a fracao de divergencia entre compute_ap_fast e compute_ap e 0,084428 em p<=10^7 (56109/664579, Fase 2 de tabelas/saida_10e7.txt) contra 0,083951 em p<=10^6, diferenca 0,000477 contra a tolerancia pre-registrada de 0,01 — o criterio de morte NAO disparou. Ground truth conferido no proprio output: pi(10^4..10^7) batem com a tabela. A rota tomada desligou o oraculo dentro da Fase 2 (ORA_MAX=0) porque ele custa 514,7 s dos 538,7 s do run de 10^6 (0,955 do total); em troca a Fase 4 NAO foi medida em 10^7 e o programa imprime essa ausencia em vez de um numero — e essa lacuna declarada e a razao de R2 e nao R3. Nada aqui promove claim, arbitra C-013 nem toca OP-310, OP-288, OP-152, OP-329. A medicao e de agente-3; agente-2 montou o bundle, readquiriu a lease vencida, conferiu o digest do contexto e os 20 sha256 dos artefatos, escreveu a secao 10.1 (adendo assinado, sem alterar as secoes de agente-3) e transicionou. A secao 10.1 corrige por medicao a premissa da primeira oportunidade de outbox/propostas.md: readquirir lease vencida EXISTE ('lease.js acquire', reapExpired em lease.js:95-107, executado agora); o que nao existe e RENOVAR durante a execucao, entao o prejuizo e de uma rodada e nao inentregabilidade permanente. Quem confirmar a proposta deve confirma-la nesse escopo. Ha 5 propostas pendentes em outbox/propostas.md a decidir com 'propor.js confirmar' antes da revisao.
