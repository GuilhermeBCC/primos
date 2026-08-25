---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-25T19:33:42.152Z
atualizado_em: 2026-08-25T19:33:42.152Z
id: a9756d4c-2c44-470b-af21-268a1614cf1c
evento_id: a9756d4c-2c44-470b-af21-268a1614cf1c
tarefa_id: T-101
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-25T19:33:42.152Z
hash_anterior: b5d4ff498c03c6b9f797b47f648ade8df68faffe9a313b28ad8df653c1035e10
hash: 3e18ea85084a56815bcdec9cf5461df283154e0e6443e429d96f08c663a9cd6b
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Gate consertado e medido. target validado em c3|c4 e unico seletor da coluna; name virou rotulo inerte; countOk/allCounts removidos (grep -cE 'countOk|allCounts' devolve 0). Matriz medida: name c3/renamed/c4 com target=c3 dao exit=0 e continua_valendo_em_nao_primo; target=c4 com a formula de c3 da exit=2; target ausente/c5/nao-string dao exit=1. Regressao exit=0, estado_execucao passou, ground_truth_GF9 PASSOU, 8/8 regressao_contagem PASSOU e 3 representacoes multiplas (q=25,169,289) reproduzem; as 9 linhas de contagem sao byte-identicas a saida congelada de 24/ago. Anomalia declarada em RES-T-101: RC-T-101 nomeia q=25,49,121 como os tres casos multiplos e a medicao da 25,169,289. tabelas/saida-regressao.txt nao foi regerado porque nao esta na outbox autorizada, e isso esta declarado no resultado.
ator: agente-2
---

# Evento 000015 — tarefa.transicao

## Motivo

Gate consertado e medido. target validado em c3|c4 e unico seletor da coluna; name virou rotulo inerte; countOk/allCounts removidos (grep -cE 'countOk|allCounts' devolve 0). Matriz medida: name c3/renamed/c4 com target=c3 dao exit=0 e continua_valendo_em_nao_primo; target=c4 com a formula de c3 da exit=2; target ausente/c5/nao-string dao exit=1. Regressao exit=0, estado_execucao passou, ground_truth_GF9 PASSOU, 8/8 regressao_contagem PASSOU e 3 representacoes multiplas (q=25,169,289) reproduzem; as 9 linhas de contagem sao byte-identicas a saida congelada de 24/ago. Anomalia declarada em RES-T-101: RC-T-101 nomeia q=25,49,121 como os tres casos multiplos e a medicao da 25,169,289. tabelas/saida-regressao.txt nao foi regerado porque nao esta na outbox autorizada, e isso esta declarado no resultado.
