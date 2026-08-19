---
id: T-070
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-070
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: roundtrip numa tarefa de teste. Falha se qualquer uma das quatro ocorrer — (a) a aresta em_conformidade -> devolvida for recusada por alguma porta existente; (b) despertar --ator A --reservar devolver ordem com papel revisor-critico para o ator A que devolveu como integrador; (c) a tarefa em devolvida nao for oferecida a ator nenhum, isto e, ficar invisivel por falta de faixa; (d) o executor original for barrado por SEPARACAO_VIOLADA ao transicionar devolvida -> reivindicada. Se as quatro passarem e a tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra.
criado_em: 2026-08-19T17:29:57.787Z
atualizado_em: 2026-08-19T22:03:10.454Z
---

# T-070 — estado lateral devolvida como destino da devolucao por defeito formal

## Objetivo

trocar NEXT.em_conformidade -> resultado_entregue por NEXT.em_conformidade -> devolvida, com NEXT.devolvida = {reivindicada, bloqueada, cancelada}, devolvida em EXIGEM_ATOR, faixa propria em PRIORIDADE do despertar acima de resultado_entregue servindo o papel da tarefa, e a excecao de separacao que permite ao executor original retomar

## Instrucoes

Proposta pelo executor de T-057, confirmada por agente-2. Motivo declarado: e a decisao que T-057 tomou, e as razoes estao no resultado.md secoes 1.1 a 3, lidas no codigo congelado do bundle. Em resumo: executando nao serve porque requireClaimLease recusaria a aresta (a claim lease e liberada na entrega original), porque executando esta fora de EXIGEM_ATOR e portanto nao grava ator, e porque a faixa de executando no despertar ja significa execucao orfanada por lease expirada. O item (d) do criterio de morte e achado desta tarefa e nao esta em OP-111, OP-155 nem OP-211: exigirSeparacao barra o executor original ao reentrar em reivindicada, com uma mensagem sobre julgar, e consertar o proprio defeito formal nao e julgar. Se esta tarefa falhar, resultado_entregue continua sendo o destino e sobra a guarda de conteudo da proposta 1. CRITERIO DE MORTE: roundtrip numa tarefa de teste. Falha se qualquer uma das quatro ocorrer — (a) a aresta em_conformidade -> devolvida for recusada por alguma porta existente; (b) despertar --ator A --reservar devolver ordem com papel revisor-critico para o ator A que devolveu como integrador; (c) a tarefa em devolvida nao for oferecida a ator nenhum, isto e, ficar invisivel por falta de faixa; (d) o executor original for barrado por SEPARACAO_VIOLADA ao transicionar devolvida -> reivindicada. Se as quatro passarem e a tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra. NAO promover claim e nao escrever em obsidian/.
