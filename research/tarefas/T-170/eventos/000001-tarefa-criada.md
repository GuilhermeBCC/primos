---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-07T20:15:09.132Z
atualizado_em: 2026-09-07T20:15:09.132Z
id: 410ca018-707f-45ee-8e48-c1042ab9324d
evento_id: 410ca018-707f-45ee-8e48-c1042ab9324d
tarefa_id: T-170
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-07T20:15:09.132Z
hash_anterior: null
hash: 71030959ad9807cd6d8404230ecc23eb8fb8304efb23a29d1b442fe2b2c77a42
titulo: Implementar DEC-006 — estado proprio para oportunidade cuja tarefa terminou sem resolve-la
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. `npm test` nao voltar verde depois do conserto. A linha de base desta arvore, medida em 2026-09-07T20:09:44Z, e `tests 311 / pass 309 / fail 0 / skipped 2`, saida 0; qualquer `fail` acima de 0, ou saida diferente de 0, reprova; 2. o teste novo exigido em E5 **nao** reprovar na arvore sem o conserto — teste que passa dos dois lados nao trava regressao nenhuma, e a entrega tem de mostrar as duas saidas; 3. o inventario de E1 devolver **4 ou menos** superficies, ou uma varredura de conferencia com grafia diferente das declaradas achar superficie que enumera estado de oportunidade e que a entrega nem alterou nem declarou fora de escopo com razao. O piso e **5** porque a quinta — `research/testes/painel.test.js`, fora das raizes que `DEC-006` varreu — ja foi medida em 2026-09-07T20:08:37Z; 4. uma oportunidade posta no estado novo continuar sendo servida como candidata pela triagem de `research/ferramentas/planejar.js`, ou descrita por `research/ferramentas/despertar.js` com a frase "tem tarefa a caminho ou em curso", que para este estado e falsa; 5. a entrega **selar** o nome do estado como decisao propria em vez de leva-lo ao dono como proposta, ou **passar em silencio** pela subfaixa `falhou`/`cancelada`; 6. o `estado` de `OP-651`, ou de qualquer outra oportunidade ja existente, mudar — migrar o passivo esta fora de escopo, e reetiquetar `OP-651` a mao e o ato que o criterio de morte 4 dela proibe.
objetivo_sha256: 2b829731b47cad76a30f3157d0bc68c7a55bfae7216aea60c6d303ba503a41fb
instrucoes_sha256: 4784de7276d489c887b699a4a192bfedcef948da4500a5986fd97fec0ababb2f
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
