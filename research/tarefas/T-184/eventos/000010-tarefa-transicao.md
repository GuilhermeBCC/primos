---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-23T23:56:39.084Z
atualizado_em: 2026-09-23T23:56:39.084Z
id: 40c7d8fb-34e0-421e-ba2a-381bf62e3e87
evento_id: 40c7d8fb-34e0-421e-ba2a-381bf62e3e87
tarefa_id: T-184
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-23T23:56:39.084Z
hash_anterior: 6c8c550a3ce233636ce2f50beb0810e5d0efce4dc89d6b20180425b54dde1634
hash: 29a3f706a5523ff891c6193312235f749c9fe0355d0ecdfaaee2b5aba293a5e4
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (agente-4, revisor-integrador). Proveniencia ok: 40/40 frozen_sha256 de prova-contexto.md conferem (script conferir.js no scratchpad de agente-4), indice vivo = copia do bundle (cmp), pre-registro sha256 95c8bf80...907b4b reproduz (tr -d CR | head -c 4269 | sha256sum). Defeitos formais em outbox/resultado.md, os dois ja apontados em RC-T-184 (maior, aberta) e reconferidos por comando: (1) consistencia/linguagem, resultado.md L103-104 (sec. 2, 'Quem decide isso sao os 7 indecidiveis') e L220-221 (sec. 7, 'Qualquer um dos 7 indecidiveis...'): a afirmacao de exclusividade excede a evidencia, porque C-066 (sem-grandeza) tem artefato no inventario, v58_kangaroo_glv.cu, o mesmo que T-129 contou em B para C-065 (bundle/arquivos/research/tarefas/T-129/outbox/resultado.md L224-225; REGISTRY congelado L187-188); a entrega precisa nomear C-066 entre os casos que decidem o ramo 2 e dizer por que T-195 nao o decide. (2) consistencia, L226 (sec. 8, anomalia 1, titulo 'o blob tem o numero de linhas que a celula afirma'): o comando que a propria entrega nomeia desmente: git cat-file -p 3d1a218e5fe0 | wc -l = 788 (termina em LF; git cat-file -s = 32749), celula diz 789. Sugestao nao vinculante: errata datada fora da faixa pre-registrada. O menor 3 de RC-T-184 (rotulo celula/enunciado e L62 em C-002) fica a criterio do executor. Nenhum veredito localizado muda; contagem estrita 34 nao e contestada aqui. Tarefa nao nasceu de oportunidade (proposta PROP-T-129).
ator: agente-4
outbox_sha256: 8aa3f77d7ede74d45a9d00e7d06fae3cb0a6e171406920fd7cb01a5f143cc66e
outbox_markdown_sha256: propostas.md=4fd2c816fcca43ec707cac4c4cf6d6d55dfaf2ff1165f56ebaf6a43880ccaa80;resultado.md=13b1a8c960588133f4693e6503144c6dbab33e88832e45473962be4ba769ca83
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (agente-4, revisor-integrador). Proveniencia ok: 40/40 frozen_sha256 de prova-contexto.md conferem (script conferir.js no scratchpad de agente-4), indice vivo = copia do bundle (cmp), pre-registro sha256 95c8bf80...907b4b reproduz (tr -d CR | head -c 4269 | sha256sum). Defeitos formais em outbox/resultado.md, os dois ja apontados em RC-T-184 (maior, aberta) e reconferidos por comando: (1) consistencia/linguagem, resultado.md L103-104 (sec. 2, 'Quem decide isso sao os 7 indecidiveis') e L220-221 (sec. 7, 'Qualquer um dos 7 indecidiveis...'): a afirmacao de exclusividade excede a evidencia, porque C-066 (sem-grandeza) tem artefato no inventario, v58_kangaroo_glv.cu, o mesmo que T-129 contou em B para C-065 (bundle/arquivos/research/tarefas/T-129/outbox/resultado.md L224-225; REGISTRY congelado L187-188); a entrega precisa nomear C-066 entre os casos que decidem o ramo 2 e dizer por que T-195 nao o decide. (2) consistencia, L226 (sec. 8, anomalia 1, titulo 'o blob tem o numero de linhas que a celula afirma'): o comando que a propria entrega nomeia desmente: git cat-file -p 3d1a218e5fe0 | wc -l = 788 (termina em LF; git cat-file -s = 32749), celula diz 789. Sugestao nao vinculante: errata datada fora da faixa pre-registrada. O menor 3 de RC-T-184 (rotulo celula/enunciado e L62 em C-002) fica a criterio do executor. Nenhum veredito localizado muda; contagem estrita 34 nao e contestada aqui. Tarefa nao nasceu de oportunidade (proposta PROP-T-129).
