---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-24T17:55:57.290Z
atualizado_em: 2026-08-24T17:55:57.290Z
id: 944d3f60-3b24-4376-ba3b-bf91d8fdabf3
evento_id: 944d3f60-3b24-4376-ba3b-bf91d8fdabf3
tarefa_id: T-084
sequencia: 22
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-24T17:55:57.290Z
hash_anterior: 82bf39d2e42868b6fb588a47259fad8f3e461b6abf88acfda5b94ac75f39a4d0
hash: e64c59064f85094425a8ba9e760ca4efa6fd5e77e4555b37aa35436d5987bcf0
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Conformidade devolve para o conserto formal do Achado 2 de RC-T-084, sem reabrir merito: outbox/codigo/medicao.js linhas 384-386 declara 'qualquer documento congelado' e linha 429 declara 'corpus congelado', mas o loop das linhas 388-400 percorre somente as cinco entradas fixas de DOCS; outbox/resultado.md linhas 231 e 246 e tabelas/saida_medicao.txt linhas correspondentes repetem o escopo falso. Trocar os rotulos por 'os cinco documentos de DOCS' em codigo e resultado, reexecutar medicao.js e atualizar saida_medicao.txt para manter relatorio e saida bruta consistentes. As 9 ocorrencias medidas e o veredito das clausulas permanecem inalterados; RC-T-084 segue maior, aberto e nao bloqueante.
ator: saneamento-d
outbox_sha256: 7a00a6b293633ab6d4d994f051ce25361f949c0e3c5d4a8597ead671f20545a0
---

# Evento 000022 — tarefa.transicao

## Motivo

Conformidade devolve para o conserto formal do Achado 2 de RC-T-084, sem reabrir merito: outbox/codigo/medicao.js linhas 384-386 declara 'qualquer documento congelado' e linha 429 declara 'corpus congelado', mas o loop das linhas 388-400 percorre somente as cinco entradas fixas de DOCS; outbox/resultado.md linhas 231 e 246 e tabelas/saida_medicao.txt linhas correspondentes repetem o escopo falso. Trocar os rotulos por 'os cinco documentos de DOCS' em codigo e resultado, reexecutar medicao.js e atualizar saida_medicao.txt para manter relatorio e saida bruta consistentes. As 9 ocorrencias medidas e o veredito das clausulas permanecem inalterados; RC-T-084 segue maior, aberto e nao bloqueante.
