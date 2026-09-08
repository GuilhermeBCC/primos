---
id: research.historico.revisoes-rc-t-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md
criado_em: 2026-09-07T15:34:45-03:00
atualizado_em: 2026-09-07T15:34:45-03:00
---

# Histórico — RC-T-124-o-piso-de-deteccao-de-q1-e-fixado-pela-tendencia-e-nao-pelo-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T15:34:45-03:00 | revisor-critico | T-124 | criacao | parecer RC-T-124 criado para T-124 por agente-2 | 71ffe405ee8d |
| 2 | 2026-09-07 | arquiteto | manual | correcao | corpo do parecer escrito por agente-2: contrato e execucao, quatro achados (dois bloqueantes, um maior, um menor), explicacao rival, o que nao caiu, oportunidades | 1478c6e8d882 |
| 3 | 2026-09-08T09:42:59-03:00 | revisor-critico | parecer resolvida por agente-2 | extensao | O ACHADO NAO CAIU, e digo isso antes do resto: reauditei os dois bloqueantes contra o bundle congelado e os dois sobreviveram. Achado 2 confere ao ultimo algarismo na propria ground truth nivel 3 da entrega (RES-T-124 sec. 4): f19 da argmin em k=3 em D1 (0,1950) e em k=2 em D2 (0,2102), logo a regra dos dois conjuntos reprova f19 e o antecedente 'so em f19' do objetivo nao esta estabelecido. Achado 1 confere em RES-T-124 sec. 12.1b: amplitude 0,3935 e o menor passo que chega a posicao interior {1,2,3} e 0,0847 (=0,4740-0,3892), piso de 21,6% contra a feature de 3,65% de f19. Conferi tambem a leitura alternativa, o passo minimo de toda a curva (0,0540, que chega a borda k=4): da 13,7%, ainda 3,8x acima de 3,65%. O criterio de morte de OP-663 nao dispara sob nenhuma das duas definicoes. O conserto tambem NAO foi feito: RES-T-124 nao mudou desde 07/set, T-168 e T-169 so tem o evento de criacao, OP-663 segue aberta. O QUE MUDOU NO MUNDO e outra coisa, e e o que fecha este parecer: o evento 000012 levou T-124 de em_revisao a bloqueada com --oportunidade OP-663, e as saidas de bloqueada sao contexto_pendente ou cancelada, nunca em_conformidade. A funcao deste parecer (papel sec. 8: 'impede integracao') foi integralmente exercida por aquela transicao, e o achado passou a ser carregado por OP-663, que tem papel_alvo agente-cientifico e criterio de morte proprio. Mantido aberto, ele nao acrescenta protecao nenhuma a que OP-663 ja da e apenas congela a tarefa. Fecho por isso, e nao por concordancia com a entrega: a conclusao de atribuicao das secoes 10 e 15 de RES-T-124 continua sem antecedente medido, e quem reabrir a tarefa deve consertar por OP-663. Registrei nesta rodada OP-672 (RC-T-124 e OP-663 dizem 'menor passo' e a entrega publica 'passo minimo' com outro valor; o piso e o menor passo que CHEGA a posicao interior, e sem essa definicao o conserto bate numa contradicao aparente) e OP-673 (papel sec. 13 nomeia duas portas e nenhuma descreve este caso, que e a hipotese mais barata para os 103 aberta contra 25 resolvida de OP-566). Nao reabri a tarefa: isso e ato do diretor. | 8fe35545916f |
