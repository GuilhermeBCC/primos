---
id: PROP-T-131
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: a projecao agora publica quando o legado pode cair, e ninguem le esse numero periodicamente
- decidido_por: agente-2
- objetivo: index.md passou a declarar as duas condicoes que liberam a leitura do REGISTRY — zero claims so no legado e todas as entidades em migrada — mas nada no fluxo observa esse par nem avisa quando ele fecha; hoje sao 10 e 70, e quem descobrir que zerou vai ser quem por acaso reler a projecao.
- morte: nao se aplica, e registro.
- porque: T-131 escreveu o criterio de encerramento dentro da propria projecao para o progresso ficar visivel, e visivel nao e o mesmo que observado. A retrospectiva ja tem o habito de medir distancia e agora tem a secao Encerrados, que compara contador com contador — os dois numeros cabem la. Tipo: registro.

### tarefa: decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas
- decidido_por: agente-2
- objetivo: 630 linhas de propriedade.md declaram origem_legada em fontes-legadas/ com hash_legado, e propriedade.js exige o arquivo existir e bater em TODA fase, inclusive depois de migrada; decidir se a coluna deixa de apontar para pasta viva, se a regra passa a valer so ate a fase migrada, ou se a pasta fica para sempre.
- morte: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco.
- porque: T-131 fechou o item 2 dos tres que a investigacao anterior mediu, e mediu de novo que este e o item que de fato prende: migrar as 70 entidades nao solta um byte de fontes-legadas. Enquanto isso nao for decidido, todo trabalho de migracao e feito sob a expectativa de um desfecho que a regra atual nao permite. E decisao de norma e por isso o papel_alvo e o dono. Tipo: registro.

### oportunidade: presente_em e um campo novo do grafo e nenhum consumidor o le ainda
- decidido_por: agente-2
- objetivo: cada claim de graph.json passou a carregar presente_em (ambos, so_legado, so_research) e a reconciliacao esta em graph.reconciliacao, mas so index.md os exibe; o index.html e a API de brain.js seguem sem mostrar de qual camada cada claim veio.
- morte: nao se aplica, e registro.
- porque: o campo existe para que a distancia entre as camadas seja legivel em qualquer superficie, e hoje ela e legivel em uma so. Quem ler o grafo pela API continua sem saber que 10 claims nao tem equivalente em research/. Tipo: defeito, classe divergencia-nao-comparada.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-136` — decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas
- **encaminhada** 1 (a projecao agora publica quando o legado pode cair, e ninguem le esse numero periodicamente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (presente_em e um campo novo do grafo e nenhum consumidor o le ainda): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 2 (decidir o que fazer com o portao de hash_legado, que e o unico bloqueio real para excluir fontes-legadas): sem '- classe:'; sera gravada a classe default 'pesquisa'
