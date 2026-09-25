---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-25T02:31:14.128Z
atualizado_em: 2026-09-25T02:31:14.128Z
id: 4d75c816-bfe8-47f6-b291-177b4f32f643
evento_id: 4d75c816-bfe8-47f6-b291-177b4f32f643
tarefa_id: T-202
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-25T02:31:14.128Z
hash_anterior: 9089ed1009b8e10a6d84a7bb462777ec76b0eee53dda6fb887a17ec4836a61ce
hash: 3053cf5a8643a63fd744c4f887a5edd929c8b4a7170bc4d569f5be8f5a99eca6
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito de contrato/escopo na outbox: outbox/codigo/despertar.js:570-575 gera sub-${pai}-a para qualquer pai nao vazio sem prefixo sub-, mas :586-588 restringe pai a [a-z0-9-]; o comentario :579-585 afirma mesma forma para guarda e alocador. outbox/resultado.md:12 reivindica aceitar exatamente a forma cunhada e :63 diz todo nome gerado, apesar do limite reconhecido em :93-95. Conferi SHA-256 da outbox/codigo/despertar.js e do vivo: ambos 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39; node -e com nomearSubator(..., agente_1) e ehNomeDeSubator imprimiu {gerado:sub-agente_1-a,aceito:false}. RC-T-202 maior permanece aberto. Corrigir a equivalencia ou delimitar e demonstrar o dominio valido do contrato; sugestao nao vinculante, executor deve medir. Nao integro com esta contradicao.
ator: agente-5
outbox_sha256: fc6cf08a8e6eda9b28aca9852bc89fbc93b553a41884cb757480da1def65ba4e
outbox_markdown_sha256: resultado.md=239355d92adf61d07f4f579c7d2362fb095869f423431b2b412215234a0129b9
outbox_codigo_sha256: despertar.js=62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39
---

# Evento 000010 — tarefa.transicao

## Motivo

Defeito de contrato/escopo na outbox: outbox/codigo/despertar.js:570-575 gera sub-${pai}-a para qualquer pai nao vazio sem prefixo sub-, mas :586-588 restringe pai a [a-z0-9-]; o comentario :579-585 afirma mesma forma para guarda e alocador. outbox/resultado.md:12 reivindica aceitar exatamente a forma cunhada e :63 diz todo nome gerado, apesar do limite reconhecido em :93-95. Conferi SHA-256 da outbox/codigo/despertar.js e do vivo: ambos 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39; node -e com nomearSubator(..., agente_1) e ehNomeDeSubator imprimiu {gerado:sub-agente_1-a,aceito:false}. RC-T-202 maior permanece aberto. Corrigir a equivalencia ou delimitar e demonstrar o dominio valido do contrato; sugestao nao vinculante, executor deve medir. Nao integro com esta contradicao.
