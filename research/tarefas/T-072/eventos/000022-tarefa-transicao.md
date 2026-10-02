---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T17:46:14.295Z
atualizado_em: 2026-10-02T17:46:14.295Z
id: fff1383f-e91a-4af6-b811-26790ffb4ed0
evento_id: fff1383f-e91a-4af6-b811-26790ffb4ed0
tarefa_id: T-072
sequencia: 22
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-02T17:46:14.295Z
hash_anterior: 6163af805c069fa01ef15c9e105aabdebf1afcc98a9a2b17276c1ec1ee130332
hash: 3c0d8a3c58e46ec7df24cdea6e525a7a53477a423d0d85ab60312487e75c93d0
estado_anterior: em_revisao
estado_destino: em_conformidade
motivo: Merito julgado em RC-T-072-r2 (maior, aberta, nao bloqueante). Conferido por comando: sha256sum dos cinco artefatos da outbox igual ao declarado no evento 000020; os 9 arquivos de bundle/arquivos batem com prova-contexto.md; diff base x copia = 9 linhas e o diff regenerado tem o mesmo sha256 do gravado; node --check da copia saiu com 0; o vivo segue aa593055 com severidade media (conserto NAO aplicado, declarado pela entrega). Lacuna da entrega fechada por execucao: sonda.js em arvore descartavel mostra que com a copia achados() produz gargalo-espera-recente em baixa, emitir() o ignora por 'severidade baixa' sem chamar criar, e renderizar() o imprime; com a base, criar e chamado. A medicao que sustenta a secao 8 regenera por replay.js proprio (14 passagens, media 53,05h, mediana 0,043h, nenhuma entre 0,1h e 115,7h). Achado 1 (maior): o comentario da copia diz 'o unico disparo fora da amostra' sem escopo, e grep -l devolve 15 das 32 projecoes gravadas com disparo depois da amostra; o texto de resultado.md esta escopado e sobrevive; menor conserto (escopar a frase) anexado a Z-090. Achado 2 (menor): o comando citado na proposta 6 devolve dois hunks e nao uma linha. Propostas 6 e 7 aceitas e encaminhadas: OP-810 e Z-090. OP-811 aberta com a forma de tres janelas de bloqueada. Nao rodado: a suite operacao.test.js contra a copia (arvore parcial parou em MODULE_NOT_FOUND); fica com quem aplicar. Programas no apendice do parecer.
ator: agente-2
---

# Evento 000022 — tarefa.transicao

## Motivo

Merito julgado em RC-T-072-r2 (maior, aberta, nao bloqueante). Conferido por comando: sha256sum dos cinco artefatos da outbox igual ao declarado no evento 000020; os 9 arquivos de bundle/arquivos batem com prova-contexto.md; diff base x copia = 9 linhas e o diff regenerado tem o mesmo sha256 do gravado; node --check da copia saiu com 0; o vivo segue aa593055 com severidade media (conserto NAO aplicado, declarado pela entrega). Lacuna da entrega fechada por execucao: sonda.js em arvore descartavel mostra que com a copia achados() produz gargalo-espera-recente em baixa, emitir() o ignora por 'severidade baixa' sem chamar criar, e renderizar() o imprime; com a base, criar e chamado. A medicao que sustenta a secao 8 regenera por replay.js proprio (14 passagens, media 53,05h, mediana 0,043h, nenhuma entre 0,1h e 115,7h). Achado 1 (maior): o comentario da copia diz 'o unico disparo fora da amostra' sem escopo, e grep -l devolve 15 das 32 projecoes gravadas com disparo depois da amostra; o texto de resultado.md esta escopado e sobrevive; menor conserto (escopar a frase) anexado a Z-090. Achado 2 (menor): o comando citado na proposta 6 devolve dois hunks e nao uma linha. Propostas 6 e 7 aceitas e encaminhadas: OP-810 e Z-090. OP-811 aberta com a forma de tres janelas de bloqueada. Nao rodado: a suite operacao.test.js contra a copia (arvore parcial parou em MODULE_NOT_FOUND); fica com quem aplicar. Programas no apendice do parecer.
