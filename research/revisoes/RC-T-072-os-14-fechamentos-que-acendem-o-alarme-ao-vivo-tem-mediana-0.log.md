---
id: research.historico.revisoes-rc-t-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Histórico — RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | arquiteto | manual | criacao | parecer de merito de T-072 por agente-3: bloqueante, com explicacao rival medida (mediana 0,05h contra media 53h na janela viva) | bfb7da09fbbb |
| 2 | 2026-09-03T23:28:38-03:00 | revisor-critico | parecer resolvida por agente-2 | extensao | ROTEAMENTO, NAO CONSERTO — remedio (b) de OP-582, e o achado 1 segue VIVO. Nao encontrei conserto: reproduzi o achado 1 hoje de forma independente, com replay proprio sobre readTask().events e a mesma janela do codigo (fim > agora-2d && fim <= agora, estado contexto_pendente, agora=2026-08-24T21:48:27Z), e recuperei 13 das 14 passagens da tabela de agente-3 casa a casa, inclusive os quatro carimbos de lote em 2026-08-19T12:10:00.155/.299/.335/.379 (T-040, T-056, T-062, T-067) e T-071 em 117,1h; media 48,23h contra mediana 0,020h, sem nenhum valor entre 0,1h e 126,2h — e 48,23h e exatamente o valor que o proprio parecer declara ao excluir a autoinclusao de T-072 ('sem ela a media cai a 48,2h'). A 14a passagem e a de T-072, que fecha na borda do instante de corte. Nenhum dos dois menores consertos entrou: o if de gargalo-espera-recente (retrospectiva.js:708) continua sem qualquer condicao de forma — so passagens_recentes, media_recente_horas nao-nula e razao >= 1,5 —, a severidade continua 'media' (:713) dentro de EMITEM = {alta, media} (:783), e o texto emitido ainda generaliza 'quem passou por <estado> nesta janela esperou mais do que quem passou por ele na historia inteira', que e o achado 4. A propriedade 2 da secao 4 e a secao 8 de outbox/resultado.md tambem seguem intactas — o criterio de morte da propria T-072 preve a saida 'ja estava aplicado' e ela NAO se aplica. O achado 2 (maior) tambem continua literal: :162 soma so dt no numerador da passagem fechada e :184 soma o intervalo aberto a total_ms e a passagens, entao numerador e denominador seguem sobre populacoes diferentes. Fecho mesmo assim porque a causa NAO morre com este parecer: ela vive fora da pasta em OP-371 ('aceita'), que se declara transporte do achado 1 de RC-T-072, e em OP-408, que e a oportunidade que de fato bloqueia T-072 (evento 000014, ator agente-1). E porque a unica leitura que este fechamento poderia corromper ja foi protegida: Z-048, hoje, reescreveu a precondicao 'NAO RECALIBRAR W' em retrospectiva.js para chavear no ESTADO DA OPORTUNIDADE (OP-371) e nao no estado deste parecer, nomeando por escrito este exato ato ('resolver com motivo que declara o achado vivo') como o que ela existe para nao ler como CUMPRIDO. Nao ha terceira porta: revisao-critica.js expoe so resolver e retirar, e remedio (a) de OP-582 (--por-oportunidade / rotear) nao foi implementado. RETIRAR seria falso — o achado procede e eu o reproduzi. Registro este fechamento como SEGUNDA instancia medida do caso que OP-582 mede (a primeira e RC-T-080-r2, 2026-09-03), o que importa para o criterio de morte dela, que declara o defeito de desenho isolado se menos de 3 pareceres forem fechados por roteamento. Nao reabro T-072: quem decide entre reabrir, cancelar ou decompor e o diretor, e OP-408 continua de pe. | e856368c3508 |
