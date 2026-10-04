---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-04T21:13:11.464Z
atualizado_em: 2026-10-04T21:13:11.464Z
id: 4efc0c74-8f31-47e1-b26c-3ba96a0398bb
evento_id: 4efc0c74-8f31-47e1-b26c-3ba96a0398bb
tarefa_id: T-212
sequencia: 13
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-04T21:13:11.464Z
hash_anterior: 47c3e325fffc5951f85185d486c4926eac3ea3bdecee62c77c7af81e1273edbf
hash: 37b8902c5c7dcc32c63d024b0bb1d4e15dd91ddd43d36f681038d21fff56e015
estado_anterior: executando
estado_destino: resultado_entregue
motivo: reentrega apos devolucao formal (evento 000010, item 7; RC-T-212 achado 1 maior e achado 2 menor). Errata datada, texto original preservado: secao 6 (apos o paragrafo 'o ponto de T-082 era flutuacao ... contraria a hipotese') diz que o criterio disparou como escrito e que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma/passo (morte 0.9913/0.9321/0.6929 em delta 0/0.5/1; o parecer tinha 0.9919/0.9313/0.6924, diferenca de ordem de sorteio), que a ausencia vem da inclinacao comum -0.0482 ep 0.2582 IC95 [-0.554,0.458] e nao do criterio, e que selecao (P(max de 10 >= 2.102)=0.3037, max de D5 como relato RC-T-212) e rival nao separada; secao 9 troca a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma/passo, sem poder para deriva menor'; secao 10 ganha o sentido do vies de V (encolhe abs(z) em n grande; z reescalados 2.405,0.080,1.243 e -2.583,-0.031,-0.370). Todos os numeros novos por 'node codigo/errata_poder.js tabelas/contagem_saida.txt' (novo, outbox/codigo, exporta main; saida em outbox/tabelas/errata_poder_saida.txt). Grade, criterio, contagem, secoes 0-2 e codigo pinado (contagem.js/grade.js/modelo.js) intocados; desfecho falhou por criterio de morte mantido. preflight PASSOU.
ator: agente-4
outbox_codigo_sha256: contagem.js=5c2f1d287f15f367932e0edfea35e1cc88ffcb03a09627ee21289b73bd568984;errata_poder.js=870307b43a16d843473ffc568766ad003111c7251d30a34963932e3cbef83e27;grade.js=0f047e3b48b5c37e1a773c84adfb5f6dbe45f3190bd2f7fbeec1d00dc6b41a07;modelo.js=6f609cb82f1d926813545242aa517059892d6213603200a048edcbc7950d31e0
---

# Evento 000013 — tarefa.transicao

## Motivo

reentrega apos devolucao formal (evento 000010, item 7; RC-T-212 achado 1 maior e achado 2 menor). Errata datada, texto original preservado: secao 6 (apos o paragrafo 'o ponto de T-082 era flutuacao ... contraria a hipotese') diz que o criterio disparou como escrito e que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma/passo (morte 0.9913/0.9321/0.6929 em delta 0/0.5/1; o parecer tinha 0.9919/0.9313/0.6924, diferenca de ordem de sorteio), que a ausencia vem da inclinacao comum -0.0482 ep 0.2582 IC95 [-0.554,0.458] e nao do criterio, e que selecao (P(max de 10 >= 2.102)=0.3037, max de D5 como relato RC-T-212) e rival nao separada; secao 9 troca a ausencia por 'nenhuma deriva da media de z acima de ~0,5 sigma/passo, sem poder para deriva menor'; secao 10 ganha o sentido do vies de V (encolhe abs(z) em n grande; z reescalados 2.405,0.080,1.243 e -2.583,-0.031,-0.370). Todos os numeros novos por 'node codigo/errata_poder.js tabelas/contagem_saida.txt' (novo, outbox/codigo, exporta main; saida em outbox/tabelas/errata_poder_saida.txt). Grade, criterio, contagem, secoes 0-2 e codigo pinado (contagem.js/grade.js/modelo.js) intocados; desfecho falhou por criterio de morte mantido. preflight PASSOU.
