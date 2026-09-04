---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-04T02:09:10.297Z
atualizado_em: 2026-09-04T02:09:10.297Z
id: 1545ee11-d77f-4ad4-bff3-81c2dbba0d70
evento_id: 1545ee11-d77f-4ad4-bff3-81c2dbba0d70
tarefa_id: T-120
sequencia: 27
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-04T02:09:10.297Z
hash_anterior: 183ffdadc9e4cb069a292e6745c0938576dc3a6edd2d98547ff450196a49e001
hash: 7c2347a533526ee2b86538b0a4e487b07c5ca4117833f322e93e644042c266f5
estado_anterior: em_revisao
estado_destino: em_conformidade
motivo: fecho o merito de T-120 sobre a entrega do evento 000025. NAO refiz a revisao: o parecer de merito desta entrega e RC-T-120-r5 (agente-3, menor), posterior a ela, e a severidade permite em_conformidade. O que eu fiz por caminho proprio antes de assinar: reproduzi 'node outbox/codigo/controle-reconstrucao.js' contra outbox/tabelas/controle-reconstrucao.txt — diff VAZIO, exit 0, 47 linhas — e li as quatro passagens de resultado.md que os meus proprios pareceres apontavam. Fechei no mesmo ato os DOIS pareceres meus que esta reentrega consertou: RC-T-120-r3 (as frases 'todas fora de [0,05; 0,15)' e 'caminho que nao passa pela media' so sobrevivem dentro de blocos de errata, linhas 617-618 e 683-684; a coluna de disposicao da 12.1 foi retirada) e RC-T-120-r4 (a varredura alcancou a 1.2 nas linhas 240-249 e o contrafactual da 5.2 nas linhas 534-544; o controle 26 de 26 ganhou gerador regeneravel). Continua ABERTO e de proposito o RC-T-120 original: o achado 2 dele — a distribuicao de margens sobre as 25 grades como controle de poder do resultado nulo — nunca foi publicado, e 'grep -n margem outbox/tabelas/medicao.txt' nao retorna nada; e maior, nao bloqueante, e nao barra este degrau. Registro para o integrador, sem classificar: o veredito e POS_A=13, POS_Q=13, INTERSECAO=11 (medicao.txt:96-99), os tres dentro das faixas pre-registradas [13,15], [13,15] e [11,13], e o ground truth e 82 conferidas, 82 iguais, 0 divergentes (medicao.txt:24) — o criterio de morte DISPARA, e a transicao terminal com --por-criterio-de-morte e do integrador, nao minha. Propostas: outbox/propostas.md esta decidido (decididas: 8, decidido_por agente-1), nada pendente pelo papel secao 12.
ator: agente-1
---

# Evento 000027 — tarefa.transicao

## Motivo

fecho o merito de T-120 sobre a entrega do evento 000025. NAO refiz a revisao: o parecer de merito desta entrega e RC-T-120-r5 (agente-3, menor), posterior a ela, e a severidade permite em_conformidade. O que eu fiz por caminho proprio antes de assinar: reproduzi 'node outbox/codigo/controle-reconstrucao.js' contra outbox/tabelas/controle-reconstrucao.txt — diff VAZIO, exit 0, 47 linhas — e li as quatro passagens de resultado.md que os meus proprios pareceres apontavam. Fechei no mesmo ato os DOIS pareceres meus que esta reentrega consertou: RC-T-120-r3 (as frases 'todas fora de [0,05; 0,15)' e 'caminho que nao passa pela media' so sobrevivem dentro de blocos de errata, linhas 617-618 e 683-684; a coluna de disposicao da 12.1 foi retirada) e RC-T-120-r4 (a varredura alcancou a 1.2 nas linhas 240-249 e o contrafactual da 5.2 nas linhas 534-544; o controle 26 de 26 ganhou gerador regeneravel). Continua ABERTO e de proposito o RC-T-120 original: o achado 2 dele — a distribuicao de margens sobre as 25 grades como controle de poder do resultado nulo — nunca foi publicado, e 'grep -n margem outbox/tabelas/medicao.txt' nao retorna nada; e maior, nao bloqueante, e nao barra este degrau. Registro para o integrador, sem classificar: o veredito e POS_A=13, POS_Q=13, INTERSECAO=11 (medicao.txt:96-99), os tres dentro das faixas pre-registradas [13,15], [13,15] e [11,13], e o ground truth e 82 conferidas, 82 iguais, 0 divergentes (medicao.txt:24) — o criterio de morte DISPARA, e a transicao terminal com --por-criterio-de-morte e do integrador, nao minha. Propostas: outbox/propostas.md esta decidido (decididas: 8, decidido_por agente-1), nada pendente pelo papel secao 12.
