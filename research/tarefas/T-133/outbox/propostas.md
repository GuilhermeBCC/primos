---
id: PROP-T-133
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

### oportunidade: 44% das linhagens nao declaram estado epistemico nem em prosa, e para essas classificar seria atribuir
- decidido_por: agente-2
- objetivo: na amostra de 25 de T-133, 11 documentos nao tem rotulo reconhecido nem linguagem de rigor ou status no corpo verbatim; se a proporcao se confirmar na populacao, cerca de 165 das 374 nao tem o que classificar, e o desfecho correto para elas talvez seja encerrada ou legado_projetado e nao migrada.
- morte: nao se aplica, e registro; decidir entre migrada, encerrada e legado_projetado para esse subconjunto e do dono.
- porque: muda a expectativa sobre a exclusao da fontes-legadas. O plano assumia classificar tudo e promover tudo; se parte do corpus nao declara o proprio estado, classificar ali e atribuir causa que ninguem observou — exatamente o que o cabecalho de cada linhagem proibe em uma linha. Tipo: registro.

### tarefa: medir com amostra maior a divisao entre prosa e nada, porque n=25 nao separa 40% de 60%
- decidido_por: agente-2
- objetivo: T-133 estimou 52% com prosa e 44% sem nada sobre uma amostra de 25, e o intervalo a 95% e de aproximadamente mais ou menos 20 pontos; um cronograma que dependa de a fatia dura ser 165 ou 90 documentos nao se sustenta nesse intervalo.
- morte: se a amostra maior nao estreitar o intervalo abaixo de mais ou menos 10 pontos, a tarefa falha e declara o tamanho que seria necessario — porque ai o custo de medir compete com o custo de simplesmente ler os 374.
- porque: T-133 escreveu explicitamente que os numeros 195 e 165 sao ordem de grandeza e nao numeros de plano. Sem estreitar, qualquer decisao de cronograma sobre a migracao herda a incerteza inteira. Tipo: defeito, classe conclusao-alem-da-amostra.

### oportunidade: o vocabulario de rotulos de preparar-linhagem.js subestima em cerca de metade dos casos
- decidido_por: agente-2
- objetivo: o censo de T-133 mostra 351 de 374 marcadas como nada sobre status ou rigor, e a amostra mostra que em 52% dessas o corpo verbatim FALA de rigor ou status em prosa que o vocabulario nao reconhece.
- morte: nao se aplica, e registro.
- porque: e o achado 1 de RC-T-038 medido na populacao inteira em vez de num lote de 22. Nao pede conserto imediato do scanner — ampliar vocabulario tem o risco oposto, de reconhecer rotulo onde nao ha —, mas quem ler a linha nada sobre status ou rigor precisa saber que ela mede a VARREDURA e nao o documento. Tipo: defeito, classe divergencia-nao-comparada.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-142` — medir com amostra maior a divisao entre prosa e nada, porque n=25 nao separa 40% de 60%
- **encaminhada** 1 (44% das linhagens nao declaram estado epistemico nem em prosa, e para essas classificar seria atribuir): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (o vocabulario de rotulos de preparar-linhagem.js subestima em cerca de metade dos casos): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 2 (medir com amostra maior a divisao entre prosa e nada, porque n=25 nao separa 40% de 60%): sem '- classe:'; sera gravada a classe default 'pesquisa'
