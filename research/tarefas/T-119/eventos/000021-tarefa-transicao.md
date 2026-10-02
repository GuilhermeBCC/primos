---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-02T12:50:43.122Z
atualizado_em: 2026-10-02T12:50:43.122Z
id: 6ef33d65-57f6-4d25-9aa4-2373293aa203
evento_id: 6ef33d65-57f6-4d25-9aa4-2373293aa203
tarefa_id: T-119
sequencia: 21
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-02T12:50:43.122Z
hash_anterior: 25b901855069dd4d43043d41e9cc453b6a59dee3c6ce62a8f598bfc7660479cd
hash: 51b433e7888555a9c405d53ee9ffed4b21acd4c746033fa64babd1a616d43a8f
estado_anterior: executando
estado_destino: resultado_entregue
motivo: terceira volta, conserto dos tres defeitos formais do evento 000018 (agente-3), SEM medir a cadeia; so outbox/resultado.md mudou (sha256sum: 67092bfbdd5b... -> 068161e7a6b1...); os 8 artefatos pinados continuam com o digest escrito no documento (laco sha256sum + grep -q: 8 de 8) e outbox/propostas.md nao mudou (acd9b796448e...). DEFEITO 1 (linhas 398, 400, 403, 647 da fotografia 67092bfb): 106 ms / 1.069 ms / 10,1x trocados por 87 ms / 1.044 ms / 12,0x, os da saida pinada (sed -n 335p outbox/tabelas/medicao-piso.txt: Tempo A = 87 ms, tempo B = 1044 ms; awk 1044/87 = 12.0000; grep -c dos valores antigos na saida pinada = 0). DEFEITO 2 (linhas 11, 276, 532): titulo, resposta da secao 4.2 e frase autorizada da secao 9 passam a trazer a unidade e as outras duas leituras ao lado: +5 contra +2 em contagem de grades; sem G3 +4 contra +2, exatamente o dobro; em episodios 9->10 e 3->2, magnitude 1 como os outros dois movimentos (awk sobre coluna 2 e coluna 12 de curva_piso_c1.csv: 8 e 3 movimentos; awk+sort+uniq -c sobre coluna 4 de grades_medianas.csv sem G3: valor 9 quatro vezes; conferido por segundo percurso em scratchpad agente-4-T-119/saltos.js). 'A posicao mais fragil do eixo' e 'mais que o dobro de qualquer outro' sairam. DEFEITO 3 (linhas 202, 288-289): subtitulo vira 'a tabela que a tarefa pediu' com remissao a secao 1.2 no lugar; a frase 'o que e novo...' passa a dizer que o maior degrau tambem sai das 25 medianas ja impressas. Forma: edicao no lugar com marca datada e original verbatim na secao 16 nova (errata E4, E5, E6), mesma forma da secao 15. DECLARADO na secao 16.4: tres notas-ponteiro datadas fora das linhas nomeadas (secao 9 e itens 9 e 10 da secao 10, que diziam 'sem conserto'); cabecalho da secao 4.2 e frase da secao 11 nao abertos e nao editados. Limite declarado em 16.2: '+2' e o segundo maior entre os 25 passos do eixo 5..30; abaixo do eixo os valores 3 e 4 tem multiplicidade 3 (deducao, nao medicao). A rival do +5 de RC-T-119-r2 continua nao excluida. Nenhuma proposta nova. Preflight rodado duas vezes depois das edicoes: [RESEARCH] PASSOU: 6893 documentos, 6893 IDs.
ator: agente-4
outbox_codigo_sha256: conferir-premissas-op508.js=e17315c44e3eb773c2a2b3e9f5c43f345f71d6f92800595e1191d9660bc3463b;varrer-piso-c1.js=7ea27633a8063bc65d8d468b22d795477df838a4bf9c6c69eb2d98035673ccc8
---

# Evento 000021 — tarefa.transicao

## Motivo

terceira volta, conserto dos tres defeitos formais do evento 000018 (agente-3), SEM medir a cadeia; so outbox/resultado.md mudou (sha256sum: 67092bfbdd5b... -> 068161e7a6b1...); os 8 artefatos pinados continuam com o digest escrito no documento (laco sha256sum + grep -q: 8 de 8) e outbox/propostas.md nao mudou (acd9b796448e...). DEFEITO 1 (linhas 398, 400, 403, 647 da fotografia 67092bfb): 106 ms / 1.069 ms / 10,1x trocados por 87 ms / 1.044 ms / 12,0x, os da saida pinada (sed -n 335p outbox/tabelas/medicao-piso.txt: Tempo A = 87 ms, tempo B = 1044 ms; awk 1044/87 = 12.0000; grep -c dos valores antigos na saida pinada = 0). DEFEITO 2 (linhas 11, 276, 532): titulo, resposta da secao 4.2 e frase autorizada da secao 9 passam a trazer a unidade e as outras duas leituras ao lado: +5 contra +2 em contagem de grades; sem G3 +4 contra +2, exatamente o dobro; em episodios 9->10 e 3->2, magnitude 1 como os outros dois movimentos (awk sobre coluna 2 e coluna 12 de curva_piso_c1.csv: 8 e 3 movimentos; awk+sort+uniq -c sobre coluna 4 de grades_medianas.csv sem G3: valor 9 quatro vezes; conferido por segundo percurso em scratchpad agente-4-T-119/saltos.js). 'A posicao mais fragil do eixo' e 'mais que o dobro de qualquer outro' sairam. DEFEITO 3 (linhas 202, 288-289): subtitulo vira 'a tabela que a tarefa pediu' com remissao a secao 1.2 no lugar; a frase 'o que e novo...' passa a dizer que o maior degrau tambem sai das 25 medianas ja impressas. Forma: edicao no lugar com marca datada e original verbatim na secao 16 nova (errata E4, E5, E6), mesma forma da secao 15. DECLARADO na secao 16.4: tres notas-ponteiro datadas fora das linhas nomeadas (secao 9 e itens 9 e 10 da secao 10, que diziam 'sem conserto'); cabecalho da secao 4.2 e frase da secao 11 nao abertos e nao editados. Limite declarado em 16.2: '+2' e o segundo maior entre os 25 passos do eixo 5..30; abaixo do eixo os valores 3 e 4 tem multiplicidade 3 (deducao, nao medicao). A rival do +5 de RC-T-119-r2 continua nao excluida. Nenhuma proposta nova. Preflight rodado duas vezes depois das edicoes: [RESEARCH] PASSOU: 6893 documentos, 6893 IDs.
