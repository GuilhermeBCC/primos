---
id: research.historico.revisoes-rc-t-139-a-lista-de-ids-por-celula-exigida-pelo-item-3-e-pelo-criteri
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-139-a-lista-de-ids-por-celula-exigida-pelo-item-3-e-pelo-criteri.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-139-a-lista-de-ids-por-celula-exigida-pelo-item-3-e-pelo-criteri.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-139 criado para T-139 por agente-3 | 5f5f56c9aa67 |
| 2 | 2026-08-31 | revisor-critico | manual | correcao | corpo do parecer preenchido: contrato e execucao, 5 achados (1 bloqueante, 1 maior, 3 menores), explicacao rival e o que nao caiu | 4e2a9fd7671a |
| 3 | 2026-09-05T18:08:08-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | ROTEAMENTO, nao conserto: o achado 1 NAO caiu e retirar seria falso. Reproduzi o achado hoje de forma independente, sem me apoiar no relato de agente-3: (1) research/tarefas/T-139/outbox/ continua com exatamente dois arquivos, propostas.md e resultado.md — nenhum CSV, nenhum codigo, nenhuma tabela, e o manifesto autorizava codigo/*.js e tabelas/*.csv; (2) resultado.md tem UM unico commit em toda a historia, a1f59303 de 2026-08-31 20:30:57 -03, 144 insercoes, e o hash-object de hoje e 1fa02a927b4cad5ee9964c8c4b3a1505f4e55bdb — zero bytes mudaram desde que o parecer foi escrito; (3) o documento termina na linha 144, no terceiro marcador da secao 7, e a unica ocorrencia de 'classificar.js' no arquivo e o ponteiro falso que o achado nomeia; (4) MEDICAO NOVA, que o parecer nao fez e que agrava: grep -oE '\bC-[0-9]{3}\b' na entrega inteira devolve 6 IDs distintos, contra os 80 que o item 3 e o criterio de aceitacao exigiam listar por celula — a lista nao esta parcial, esta ausente por uma ordem de grandeza, e portanto nem o 60/20 nem a divergencia 9x7 da coluna do dado sao conferiveis por segundo leitor. A explicacao rival do parecer (as tres categorias positivas amplas contra uma negativa estreita) segue de pe pela mesma razao. Fecho mesmo assim porque a causa NAO morre com este parecer e nao e ele quem a segura: ela vive fora da pasta em OP-560 ('aceita', papel_alvo diretor), que e ao mesmo tempo o conserto e a parede — o evento 000009 (agente-2, 2026-09-01) bloqueou T-139 citando OP-560, e tarefas.js:1092-1098 (BLOQUEIO_AINDA_ABERTO) recusa bloqueada -> contexto_pendente enquanto ela estiver aberta. A triagem do planejador em 2026-09-01 ja registrou o deadlock por escrito: 'conserto exige reclassificar 80 claims dentro do fluxo proprio de T-139'. O parecer era segunda tranca sobre a causa unica, e mante-lo aberto so adia a faixa que serve a tarefa ao diretor, unico que sai disso por --superar-bloqueio ou reescopo. Nao ha terceira porta: revisao-critica.js expoe so resolver e retirar, e o remedio (a) de OP-582 (--por-oportunidade / rotear) nao foi implementado. Este e o remedio (b) e a QUARTA instancia medida do caso de OP-582, depois de RC-T-080-r2, RC-T-072 (ambos 2026-09-03) e RC-T-076 (2026-09-04): o criterio de morte dela contava 3 para deixar de ser caso isolado, e ja foi atravessado — nao abro oportunidade nova para nao duplicar OP-582. Os achados 2 (maior, tres das cinco entradas declaradas fora do bundle com Exclusoes vazia), 3, 4 e 5 (menores) tambem seguem sem conserto, pela mesma razao: nenhum byte da outbox foi tocado. Nao reabro T-139 — reabrir, cancelar ou decompor e ato do diretor, e OP-560 continua de pe. | bfa19d986bc0 |
