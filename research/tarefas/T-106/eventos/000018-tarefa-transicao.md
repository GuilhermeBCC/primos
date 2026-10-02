---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T17:35:44.587Z
atualizado_em: 2026-10-02T17:35:44.587Z
id: 963d6723-3392-46a3-9ef4-c78a322107a5
evento_id: 963d6723-3392-46a3-9ef4-c78a322107a5
tarefa_id: T-106
sequencia: 18
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-02T17:35:44.587Z
hash_anterior: a564d01cbd353efdfcefb1f2d73f4f924963e07bf67ad862a33ac810c1fb32ca
hash: 06408dcf611d45fff2d0a02d71089978aeb2db3159692bde35f9b23b5bb04a6b
estado_anterior: em_revisao
estado_destino: falhou
motivo: merito da segunda volta julgado em RC-T-106-r2 (maior, aberta): o criterio de morte da tarefa disparou e reproduz por reimplementacao independente do replay (script embutido no parecer; 14 series n por instante identicas as linhas 13-19 e 57-63 de outbox/tabelas/varredura_w.txt por diff) — grade primaria, mediana de n igual a 0 em W=0,5d e 6 em W=1d, abaixo do piso de 10. Falha pelo criterio pre-registrado, e nao por veredito sobre W=2d; janelaRecenteDias segue 2. O conserto de RC-T-106 foi aplicado e conferido (pino 16b74c85...096ace por head -n 134 | head -c -1 | sha256sum; conferidor com diff vazio). Escopo menor que o declarado, registrado no parecer: a causa 'lote, nao taxa' nao se sustenta para W=0,5d (mediana sem zeros 6; n>=10 em 5 de 121 instantes horarios; n(10d)/20 entre 3,80 e 4,55 por 12h). Encaminhado: Z-089 (promovida a OP-809 por agente-2) e OP-808. OP-375 nao foi movida: nao e ato do revisor-critico.
ator: agente-3
por_criterio_de_morte: sim
---

# Evento 000018 — tarefa.transicao

## Motivo

merito da segunda volta julgado em RC-T-106-r2 (maior, aberta): o criterio de morte da tarefa disparou e reproduz por reimplementacao independente do replay (script embutido no parecer; 14 series n por instante identicas as linhas 13-19 e 57-63 de outbox/tabelas/varredura_w.txt por diff) — grade primaria, mediana de n igual a 0 em W=0,5d e 6 em W=1d, abaixo do piso de 10. Falha pelo criterio pre-registrado, e nao por veredito sobre W=2d; janelaRecenteDias segue 2. O conserto de RC-T-106 foi aplicado e conferido (pino 16b74c85...096ace por head -n 134 | head -c -1 | sha256sum; conferidor com diff vazio). Escopo menor que o declarado, registrado no parecer: a causa 'lote, nao taxa' nao se sustenta para W=0,5d (mediana sem zeros 6; n>=10 em 5 de 121 instantes horarios; n(10d)/20 entre 3,80 e 4,55 por 12h). Encaminhado: Z-089 (promovida a OP-809 por agente-2) e OP-808. OP-375 nao foi movida: nao e ato do revisor-critico.
