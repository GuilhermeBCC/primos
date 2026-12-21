---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-12-21T15:25:27.893Z
atualizado_em: 2026-12-21T15:25:27.893Z
id: a47e8234-16e6-4fd1-8886-2f6e98d53134
evento_id: a47e8234-16e6-4fd1-8886-2f6e98d53134
tarefa_id: T-189
sequencia: 21
tipo_evento: tarefa.transicao
ocorrido_em: 2026-12-21T15:25:27.893Z
hash_anterior: 7ca71770731847ba5d6faf244e5b8f1ddb96bff18507f71eb86abfc653858de6
hash: 68bc27d0f05a0fa3aa14b4eed82fe7bfc8df30c3c0974a43e05713a8e96b028b
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: Defeito formal: o texto novo de research/governanca/FLUXO.md §3 (paragrafo 'Os contadores sao independentes', linha 165 do vivo) afirma independencia dos tres freios, e ela e falsa para o par faixa 13 x faixa 8. Evidencia: despertar.js vivo (sha256 0092bc44...) linha 1323 conta com atoresQueBateram(dir,'bloqueada') sem chave, e a faixa 13 grava linha com 'bloqueio' mas sem chave_tentativa (linhas 1902-1903), entao ordens de diretor na faixa 13 consomem o orcamento da faixa 8; reproduzido por RC-T-189-r2 achado 1 (dois diretores na causa viva, OP encerrada, terceiro diretor: ordem null, tarefa orfa). Lido por mim no codigo; nao reexecutei o teste temporario do critico. Conserto, sugestao nao vinculante (o executor mede de novo): dar a faixa 13 chave propria lida so pelo freio dela, mais teste do par 13 x 8; ou reescrever o paragrafo de FLUXO.md §3 sem prometer independencia dos tres e registrar o residuo (cabe em OP-581 achado 2). Tambem declarar no motivo da reentrega o rito de tres rotulos de FLUXO §14 para a norma de nivel 2 (linhagens ate aqui: sub-wf1221-4, -5, -6). O resto confere: criterio de morte nao disparou, parecer RC-T-189-r2 nao bloqueante, par parecer x 13 e 7 x 8 separados. Origem: tarefa criada a partir de OP-581; OP segue em_tarefa, sem mover.
ator: sub-wf1221-6
outbox_sha256: 025b60459e021dc7f4230b0949f8dd9eafebd6403211c9ab3430391bd6987d8c
outbox_markdown_sha256: resultado.md=0c71eb158aabdfd09d232188760ceed845ac355b35f079ef0115da1f42a4b98d
outbox_codigo_sha256: conferir-fluxo-prioridade.js=aacf5bc3268aed0371a33029d0d19c785c5d2e4c711711b25c3f8c6fdb9e2565
---

# Evento 000021 — tarefa.transicao

## Motivo

Defeito formal: o texto novo de research/governanca/FLUXO.md §3 (paragrafo 'Os contadores sao independentes', linha 165 do vivo) afirma independencia dos tres freios, e ela e falsa para o par faixa 13 x faixa 8. Evidencia: despertar.js vivo (sha256 0092bc44...) linha 1323 conta com atoresQueBateram(dir,'bloqueada') sem chave, e a faixa 13 grava linha com 'bloqueio' mas sem chave_tentativa (linhas 1902-1903), entao ordens de diretor na faixa 13 consomem o orcamento da faixa 8; reproduzido por RC-T-189-r2 achado 1 (dois diretores na causa viva, OP encerrada, terceiro diretor: ordem null, tarefa orfa). Lido por mim no codigo; nao reexecutei o teste temporario do critico. Conserto, sugestao nao vinculante (o executor mede de novo): dar a faixa 13 chave propria lida so pelo freio dela, mais teste do par 13 x 8; ou reescrever o paragrafo de FLUXO.md §3 sem prometer independencia dos tres e registrar o residuo (cabe em OP-581 achado 2). Tambem declarar no motivo da reentrega o rito de tres rotulos de FLUXO §14 para a norma de nivel 2 (linhagens ate aqui: sub-wf1221-4, -5, -6). O resto confere: criterio de morte nao disparou, parecer RC-T-189-r2 nao bloqueante, par parecer x 13 e 7 x 8 separados. Origem: tarefa criada a partir de OP-581; OP segue em_tarefa, sem mover.
