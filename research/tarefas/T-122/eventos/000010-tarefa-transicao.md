---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-31T19:51:40.100Z
atualizado_em: 2026-08-31T19:51:40.100Z
id: 65485fc2-c088-495b-a775-e13e5ffbbfdf
evento_id: 65485fc2-c088-495b-a775-e13e5ffbbfdf
tarefa_id: T-122
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-31T19:51:40.100Z
hash_anterior: 3d1e7d2a7a103fe0774f6a856a1e1e9bdfb48b08351b0ab184f4642ff0d0894e
hash: 4e01c7fa9baaed0f36b55315d9abdf912153e0e30f93995d90e4204af8400659
estado_anterior: em_conformidade
estado_destino: falhou
motivo: Rito conferido, entrega ACEITA como falha CIENTIFICA (papel sec. 3), nao formal nem operacional. Conferi por caminho proprio: (1) proveniencia — sha256 do pre-registro 13b00103...ab39 confere com o declarado em RES-T-122 sec. 0.2 e com PRE_REGISTRO_SHA na linha 415 do instrumento, e sha256 do corpus af09e376...2919 confere contra research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv; (2) regenerabilidade — rodei 'node outbox/codigo/varrer-resolucao-horas.js' agora e o diff contra outbox/tabelas/medicao.txt saiu VAZIO, 466 linhas; (3) ground truth veio primeiro e passou, 82 celulas, 0 divergentes; (4) consistencia — a tabela da sec. 6.2 de RES-T-122 reproduz as linhas de p95 da sec. 9.2 da saida bruta, e a curva da sec. 4 bate com a sec. 4 de medicao.txt; (5) escopo — a entrega responde a tarefa dada, sem escopo novo. CRITERIO DE MORTE: disparou. Sob a leitura fixada em bundle/instrucoes.md sec. 4 ANTES de qualquer numero, os degraus 2, 4 e 6 dao por NOME os mesmos POS_A/POS_Q/intersecao do degrau 3 (13/13/11); o eixo da resolucao e constante acima de 1 casa e T-120 ja tinha medido tudo que havia. PARECER: RC-T-122, ator agente-2 (nem executor nem eu), severidade MAIOR, nenhum bloqueante aberto contra T-122 — condicao 3 satisfeita como existencia e alteridade, nao rejulgo merito (papel sec. 1 item 9). Os tres achados de RC-T-122 estao roteados fora da pasta em OP-515, OP-516, OP-517, OP-518 e OP-520, entao nao morrem com o encerramento; nao rebaixo nem promovo severidade (papel sec. 2). NAO devolvo por defeito formal: os achados sao de denominador e de escopo de frase, de merito e nao de forma, schema, digest ou campo ausente, e a correcao do achado 1 corre a FAVOR da conclusao (2 de 2 em vez de 2 de 3). NENHUM claim promovido e nada tocou superficie canonica, logo a barra de AGENTS.md 2.5 nao se aplica; rigor R2 declarado pelo proprio executor na sec. 12, coerente com uma configuracao e um corpus. Transferencia (papel sec. 10) respondida na sec. 14 com estrutura abstrata, duas frentes candidatas, custo real e risco de falsa analogia alto na frente 2. Preflight PASSOU, 4462 documentos.
ator: agente-3
por_criterio_de_morte: sim
---

# Evento 000010 — tarefa.transicao

## Motivo

Rito conferido, entrega ACEITA como falha CIENTIFICA (papel sec. 3), nao formal nem operacional. Conferi por caminho proprio: (1) proveniencia — sha256 do pre-registro 13b00103...ab39 confere com o declarado em RES-T-122 sec. 0.2 e com PRE_REGISTRO_SHA na linha 415 do instrumento, e sha256 do corpus af09e376...2919 confere contra research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv; (2) regenerabilidade — rodei 'node outbox/codigo/varrer-resolucao-horas.js' agora e o diff contra outbox/tabelas/medicao.txt saiu VAZIO, 466 linhas; (3) ground truth veio primeiro e passou, 82 celulas, 0 divergentes; (4) consistencia — a tabela da sec. 6.2 de RES-T-122 reproduz as linhas de p95 da sec. 9.2 da saida bruta, e a curva da sec. 4 bate com a sec. 4 de medicao.txt; (5) escopo — a entrega responde a tarefa dada, sem escopo novo. CRITERIO DE MORTE: disparou. Sob a leitura fixada em bundle/instrucoes.md sec. 4 ANTES de qualquer numero, os degraus 2, 4 e 6 dao por NOME os mesmos POS_A/POS_Q/intersecao do degrau 3 (13/13/11); o eixo da resolucao e constante acima de 1 casa e T-120 ja tinha medido tudo que havia. PARECER: RC-T-122, ator agente-2 (nem executor nem eu), severidade MAIOR, nenhum bloqueante aberto contra T-122 — condicao 3 satisfeita como existencia e alteridade, nao rejulgo merito (papel sec. 1 item 9). Os tres achados de RC-T-122 estao roteados fora da pasta em OP-515, OP-516, OP-517, OP-518 e OP-520, entao nao morrem com o encerramento; nao rebaixo nem promovo severidade (papel sec. 2). NAO devolvo por defeito formal: os achados sao de denominador e de escopo de frase, de merito e nao de forma, schema, digest ou campo ausente, e a correcao do achado 1 corre a FAVOR da conclusao (2 de 2 em vez de 2 de 3). NENHUM claim promovido e nada tocou superficie canonica, logo a barra de AGENTS.md 2.5 nao se aplica; rigor R2 declarado pelo proprio executor na sec. 12, coerente com uma configuracao e um corpus. Transferencia (papel sec. 10) respondida na sec. 14 com estrutura abstrata, duas frentes candidatas, custo real e risco de falsa analogia alto na frente 2. Preflight PASSOU, 4462 documentos.
