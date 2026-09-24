---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-24T21:06:57.299Z
atualizado_em: 2026-09-24T21:06:57.299Z
id: 339b5e6f-47bf-481f-821c-6c9d403217e8
evento_id: 339b5e6f-47bf-481f-821c-6c9d403217e8
tarefa_id: T-186
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-24T21:06:57.299Z
hash_anterior: 9aba56315a03edc407f5a82c515371ebf33a6521869e167654acda7519311215
hash: d7de058ec8d1a61a8802dbc466a4173dd6a616d7cee2e4a618a2128239c733bc
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (item 7, linguagem epistemologica; itens 1-6 conferidos: sha256 LF dos 4 scripts de outbox/codigo batem com a tabela do resultado, bundle bee78fce com propriedade.md 00803c02 = prova-contexto.md:37, parecer RC-T-186 de codex-ator-d, maior, nenhum bloqueante aberto). Defeito: outbox/resultado.md@a7bf0574 linhas 233-241 (secao 6) conclui 'Nao achei conflito; nao ha escopo a decidir', mas bundle/arquivos/research/migracao/propriedade.md@00803c02:712 escreve a regra condicional 'Hash legado usa SHA-256 hexadecimal quando Origem legada for informada', que admite linha sem Origem legada e que o gate proposto passa a recusar em toda fase (fixtures.json, caso 'sem as duas'). A secao 6 so conferiu o codigo congelado, nao a regra escrita da tabela; a conclusao excede o que foi lido (grep -n 'Hash legado' na copia congelada). Conserto pedido: restringir a conclusao da secao 6 ao codigo e declarar a divergencia com a regra escrita da linha 712, apontando OP-772 (a regra muda junto com a instalacao T-199). Sugestao nao vinculante: na secao 5, declarar que a leitura cobre so migrar.js, o unico escritor no bundle (OP-774 cobre preparar-linhagem.js e recertificar.js, fora do bundle, e nao e conserto desta outbox). Medicoes e contagens nao precisam ser refeitas.
ator: agente-1
outbox_sha256: a33cf0a891861ca26f7bc2d412895a2a2bd70c9d54b935450fd0785616187ed1
outbox_markdown_sha256: propostas.md=00e3ff6af4384c3d7ff6efbc8ce3cb315c36d717f20523d877c489bec14aa032;resultado.md=a7bf0574a01437fc326446467177fa13da2418334f45a78d5b05e8f74c49d800
outbox_codigo_sha256: gerar-nucleo-corrigido.js=64a1e5eb52de50c4b383ffa32b625d1b510a8f2cea57492d58e1bf9f4e0df5d5;medir-t186.js=a9f885b99aa21e175461b77d81c8b402373a810bd17686884fd49f1aa45b8b81;propriedade-corrigido.js=9459d71ed9632a566a36eb736f616c29c229667592b70301daf1cfecff787989;sonda-fixtures-nucleo.js=59c2c749d3a10c50736e334f4c71181df6db0c681c864b92d9663a5e68e72ea8
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (item 7, linguagem epistemologica; itens 1-6 conferidos: sha256 LF dos 4 scripts de outbox/codigo batem com a tabela do resultado, bundle bee78fce com propriedade.md 00803c02 = prova-contexto.md:37, parecer RC-T-186 de codex-ator-d, maior, nenhum bloqueante aberto). Defeito: outbox/resultado.md@a7bf0574 linhas 233-241 (secao 6) conclui 'Nao achei conflito; nao ha escopo a decidir', mas bundle/arquivos/research/migracao/propriedade.md@00803c02:712 escreve a regra condicional 'Hash legado usa SHA-256 hexadecimal quando Origem legada for informada', que admite linha sem Origem legada e que o gate proposto passa a recusar em toda fase (fixtures.json, caso 'sem as duas'). A secao 6 so conferiu o codigo congelado, nao a regra escrita da tabela; a conclusao excede o que foi lido (grep -n 'Hash legado' na copia congelada). Conserto pedido: restringir a conclusao da secao 6 ao codigo e declarar a divergencia com a regra escrita da linha 712, apontando OP-772 (a regra muda junto com a instalacao T-199). Sugestao nao vinculante: na secao 5, declarar que a leitura cobre so migrar.js, o unico escritor no bundle (OP-774 cobre preparar-linhagem.js e recertificar.js, fora do bundle, e nao e conserto desta outbox). Medicoes e contagens nao precisam ser refeitas.
