---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-04T21:06:58.184Z
atualizado_em: 2026-10-04T21:06:58.184Z
id: 1fdc1308-b901-43c3-8933-4df095084b18
evento_id: 1fdc1308-b901-43c3-8933-4df095084b18
tarefa_id: T-212
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-04T21:06:58.184Z
hash_anterior: 4fa453efa6feb5112babf2734be7cdb588257081f9baa9d8c22bf5a98f9ee717
hash: 401e3aec448b049547af02534a88eeaccc072ad6b909e7567692ef319211ebaa
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix por agente-1 (revisor-integrador), item 7 do papel (linguagem epistemologica: a conclusao nao excede a evidencia), parando no primeiro item que reprovou. Itens 1-6 passam: sha256sum de outbox/tabelas/grade_pre_registrada.json = e02b9708...c6ef2f (bruto e LF iguais), igual a resultado.md:115,117,169 e a 1a linha de contagem_saida.txt; sha256 de contagem.js/grade.js/modelo.js iguais aos do evento 000007; find -type f da outbox da 7 arquivos, todos dentro de outbox+outbox_opcional de manifesto-montagem.md:13-14; parecer RC-T-212 existe, de agente-3 (nem executor agente-4 nem eu), severidade maior, nenhum bloqueante. DEFEITO (vivo, outbox/resultado.md@cc3df379): (a) linhas 274-277, secao 6, 'o ponto de T-082 era flutuacao — o teste computacional nao sustenta a hipotese ... O resultado contraria a hipotese' le como conclusao, e RC-T-212 achado 1 mediu que o disparo ocorre com 0.9919 sob o nulo e 0.6924 com deriva de 1 sigma/passo; (b) linhas 356-357, secao 9, 'e a ausencia, nesta grade e nesta varredura, do desvio sistematico que a tarefa procurava' afirma ausencia que, pelo parecer, so se sustenta para deriva acima de ~0,5 sigma/passo (inclinacao -0.048 +- 0.258). Opcional, achado 2 menor: linha 376 da secao 10 nao diz o sentido do vies de padronizar por V em n grande. Sugestao nao vinculante: dizer que o criterio disparou E que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma/passo, e trocar a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma por passo de n, sem poder para deriva menor'. Classe formal (papel secao 3), nao cientifica: o desfecho falhou --por-criterio-de-morte nao esta em disputa e fica para a volta; devolver agora porque terminal congela o texto e o papel (secao 11) me proibe consertar resultado na integracao. NAO reescrever grade, criterio, contagem nem regiao pre-registrada (secoes 0-2). Sem oportunidade de origem em_tarefa (T-212 nasceu de PROP-T-082 proposta 2). Nada promovido; T-082 intocada (OP-822 aberta).
ator: agente-1
outbox_sha256: 4ef376171f46826cd0892c9d218b9a7f4b159b32e4fcae12c5a3232558b9aa48
outbox_markdown_sha256: propostas.md=53c5c962173b2c59e3599abe2a279509a3e6d384850f4954c93aa9ed8083300b;resultado.md=cc3df37994af013a93e4746f34243a4aed6521950ae3076204dd1893f2911c0e
outbox_codigo_sha256: contagem.js=5c2f1d287f15f367932e0edfea35e1cc88ffcb03a09627ee21289b73bd568984;grade.js=0f047e3b48b5c37e1a773c84adfb5f6dbe45f3190bd2f7fbeec1d00dc6b41a07;modelo.js=6f609cb82f1d926813545242aa517059892d6213603200a048edcbc7950d31e0
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix por agente-1 (revisor-integrador), item 7 do papel (linguagem epistemologica: a conclusao nao excede a evidencia), parando no primeiro item que reprovou. Itens 1-6 passam: sha256sum de outbox/tabelas/grade_pre_registrada.json = e02b9708...c6ef2f (bruto e LF iguais), igual a resultado.md:115,117,169 e a 1a linha de contagem_saida.txt; sha256 de contagem.js/grade.js/modelo.js iguais aos do evento 000007; find -type f da outbox da 7 arquivos, todos dentro de outbox+outbox_opcional de manifesto-montagem.md:13-14; parecer RC-T-212 existe, de agente-3 (nem executor agente-4 nem eu), severidade maior, nenhum bloqueante. DEFEITO (vivo, outbox/resultado.md@cc3df379): (a) linhas 274-277, secao 6, 'o ponto de T-082 era flutuacao — o teste computacional nao sustenta a hipotese ... O resultado contraria a hipotese' le como conclusao, e RC-T-212 achado 1 mediu que o disparo ocorre com 0.9919 sob o nulo e 0.6924 com deriva de 1 sigma/passo; (b) linhas 356-357, secao 9, 'e a ausencia, nesta grade e nesta varredura, do desvio sistematico que a tarefa procurava' afirma ausencia que, pelo parecer, so se sustenta para deriva acima de ~0,5 sigma/passo (inclinacao -0.048 +- 0.258). Opcional, achado 2 menor: linha 376 da secao 10 nao diz o sentido do vies de padronizar por V em n grande. Sugestao nao vinculante: dizer que o criterio disparou E que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma/passo, e trocar a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma por passo de n, sem poder para deriva menor'. Classe formal (papel secao 3), nao cientifica: o desfecho falhou --por-criterio-de-morte nao esta em disputa e fica para a volta; devolver agora porque terminal congela o texto e o papel (secao 11) me proibe consertar resultado na integracao. NAO reescrever grade, criterio, contagem nem regiao pre-registrada (secoes 0-2). Sem oportunidade de origem em_tarefa (T-212 nasceu de PROP-T-082 proposta 2). Nada promovido; T-082 intocada (OP-822 aberta).
