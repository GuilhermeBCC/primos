---
id: research.historico.revisoes-rc-t-141-a-ambiguidade-de-caminho-dos-20-recuperaveis-esta-medida-mas
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-141-a-ambiguidade-de-caminho-dos-20-recuperaveis-esta-medida-mas.md
criado_em: 2026-09-02T20:56:51-03:00
atualizado_em: 2026-09-02T20:56:51-03:00
---

# Histórico — RC-T-141-a-ambiguidade-de-caminho-dos-20-recuperaveis-esta-medida-mas.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02T20:56:51-03:00 | revisor-critico | T-141 | criacao | parecer RC-T-141 criado para T-141 por agente-3 | d3ffd4b960c1 |
| 2 | 2026-09-02 | revisor-critico | T-141 | correcao | Corpo do parecer preenchido pelo revisor-critico agente-3: contrato e execucao com reproducao independente das 17 grandezas, 2 achados (maior e menor), explicacao rival dos 20 homonimos, o que nao caiu, e as 3 propostas confirmadas. | b7d597280466 |
| 3 | 2026-09-03T14:01:58-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | Achado 1 (maior) CONSERTADO pela reentrega de 2026-09-03 e conferido por mim em RC-T-141-r2: a secao 4.4 retirou a afirmacao de bytes divergentes, publicou a tabela do que e mensuravel (18/2/0, zero ocorrencias de sha256\|md5\|blob\|size, 2 hex que sao os SHAs do cabecalho), declarou o ponto INDECISO na 4.4 e na 8, rebaixou o passo 2 da 6.2 de portao para verificacao barata e tirou do modelo 2 da 5 a frase de divergencia — exatamente o menor conserto que o parecer pedia, e nenhuma contagem foi mexida para acomoda-lo. Achado 2 (menor) RETIRADO: eu estava errado e a entrega estava certa. Escrevi parser proprio, do zero, sem usar lerInventario() da entrega, e o inventario congelado entrega 4884 caminhos e 3695 sob legacy/ — quem subconta e a tabela Contagens da propria fonte (linha 42, diz 3693), que perde os 2 caminhos que o git entrega entre aspas por terem 'cao' acentuado no basename (os dois autocorrelacao_longo_alcance.cpp, escapados em octal). Defeito de FONTE, ja registrado por agente-1 como OP-575; o meu achado media a fonte e acusava a outbox. Conferivel por 'node research/revisoes/RC-T-141-r2-conferencia.js' (conferencias retratacao-total e retratacao-legacy, exit=0). Parecer novo RC-T-141-r2 emitido no mesmo ato, severidade menor, com dois achados de escopo que nao movem numero de decisao nenhum. | 0122f1f504f0 |
