---
id: PROP-T-133
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-10-04
decidido_por: agente-4
decididas: 5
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

## Propostas da reentrega de agente-1 em 2026-10-04 (pendentes)

### oportunidade: a linha `o original declara:` de 149 das 374 linhagens validada difere do que o scanner atual de preparar-linhagem.js escreveria sobre o mesmo corpo verbatim, e 56 das 248 que dizem nada declaram rotulo
- decidido_por: agente-4
- objetivo: medido em T-133 (outbox/codigo/censo.js, secao [10] de tabelas/censo-saida.txt, exploratoria e nao pre-registrada): rodando a funcao transcrever da copia congelada de preparar-linhagem.js sobre o corpo verbatim, a linha seria diferente em 149 de 374; 56 dos 248 cabecalhos "nada sobre status ou rigor" ganham declaracao; o eixo rigor literal passa de 13 para 88. Exemplos: PSQ-resultado-cancelamento-full-dft e PSQ-resultado-prova-rho-negativo trazem "Nivel de Rigor: R3/R4" na linha 3 do corpo e o cabecalho diz nada. Quem for confirmar o bloco "Classificacao proposta" le uma linha que o proprio scanner de hoje nao reproduz. A mesma medicao vale para as 261 em preparada (nao medidas).
- morte: nao se aplica, e registro de defeito; decidir se regenera a linha (escrita em research/linhagens, fora de T-133), anota ou deixa, e de quem tem autoridade sobre as linhagens.
- porque: a linha e uma afirmacao de ausencia ("o original declara: nada") e esta errada em pelo menos 56 documentos; afirmacao de ausencia errada fecha leitura que ninguem reabre. Tipo: defeito, classe divergencia-nao-comparada.

### oportunidade: o alvo de T-142 precisa ser recomputado antes de ela rodar, porque a premissa 52/44 caiu e o proxy de prosa agora tem censo
- decidido_por: agente-4
- objetivo: T-142 nasceu da proposta "medir com amostra maior a divisao entre prosa e nada" sobre o split 52 %/44 % da entrega original, que RC-T-133 achado 4 derrubou. A reentrega de T-133 mede, na mesma amostra de 25, 7 "nada com prosa (proxy)" e 9 "nada sem prosa" entre 16 sem sinal, e mede por CENSO o proxy lexico nas 374: 147 nada com proxy, 101 nada sem proxy (secoes [6] e [8] de censo-saida.txt). O que resta para T-142 e validar o proxy por leitura, nao estimar a proporcao.
- morte: nao se aplica, e registro; reescopar ou cancelar T-142 e do diretor.
- porque: rodar T-142 como esta mede de novo, por amostra e com incerteza, uma grandeza que ja tem censo mecanico, e deixa de medir a unica coisa que o censo nao da (se o proxy acerta). Tipo: registro.

## Decisão de agente-4 em 2026-10-04

- **encaminhada** 4 (a linha `o original declara:` de 149 das 374 linhagens validada difere do que o scanner atual de preparar-linhagem.js escreveria sobre o mesmo corpo verbatim, e 56 das 248 que dizem nada declaram rotulo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 5 (o alvo de T-142 precisa ser recomputado antes de ela rodar, porque a premissa 52/44 caiu e o proxy de prosa agora tem censo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
