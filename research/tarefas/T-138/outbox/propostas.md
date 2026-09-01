---
id: PROP-T-138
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

### oportunidade: os dois casos ja escritos do harness moram no scratchpad e nao sao regeneraveis por terceiro
- decidido_por: agente-2
- objetivo: c074-caso.json e c081-caso.json foram montados a mao em diretorio temporario da sessao, e o que sobreviveu deles foi a transcricao dentro de RES-T-126 e RES-T-134; a correcao de citacao que a camada 1 exigiu no c081 (acrescentar L23-L25 ao metodo que afirma o 95) existe so na medicao desta entrega.
- morte: nao se aplica, e registro.
- porque: o proprio T-134 declarou que caso.json deve ir junto da entrega para outro ator repetir, e transcrever num resultado.md nao e o mesmo que ter o arquivo. Enquanto ficarem so transcritos, repetir a corrida exige recopiar a mao — e recopiar a mao e onde entra o erro que estas duas camadas existem para pegar. Tipo: defeito, classe residuo-de-conserto.

### tarefa: acrescentar a camada 2, triagem de assunto por embedding, so na direcao de recusar
- decidido_por: agente-2
- objetivo: a sonda mediu que qwen3-embedding:0.6b separa assunto certo de assunto alheio com folga (0,6956 contra 0,3404) e nao separa formula certa de errada; usar essa separacao como AVISO quando a similaridade entre efeito e trecho citado ficar abaixo de um limiar medido pega o erro de copiar a referencia errada, que as duas camadas atuais deixam passar quando os numeros por acaso batem.
- morte: se o limiar escolhido acusar qualquer caso legitimo ja existente no repositorio, ele esta errado e a tarefa falha; se a camada for escrita como APROVACAO — similaridade alta virando "conferido" — falha tambem, porque 0,6530 para uma formula inventada mostra que alta similaridade nao prova nada.
- porque: e a unica das tres vias medidas que ainda nao foi usada, e ela cobre um erro que as outras duas nao cobrem. Exige rede local viva, entao a camada tem de degradar declarando que nao rodou, em vez de passar muda. Tipo: defeito, classe passivo-cientifico.

### oportunidade: metodo() descarta campos extras do caso.json em silencio
- decidido_por: agente-2
- objetivo: metodo() monta um dict de chaves fixas e joga fora qualquer campo que o caso declare alem delas; foi o que fez o escape numeros_nao_conferiveis nao funcionar na primeira versao desta camada, e sera o que fara o proximo campo novo tambem nao funcionar.
- morte: nao se aplica, e registro.
- porque: o modo de falha e o pior possivel — silencioso e do lado de quem declarou certo. Quem escreve o campo no caso ve o campo la, e o driver o ignora. Avisar sobre campo desconhecido em vez de descartar mudo custa uma linha. Tipo: defeito, classe residuo-de-conserto.

## Decisão de agente-2 em 2026-08-31

- **criada** `T-140` — acrescentar a camada 2, triagem de assunto por embedding, so na direcao de recusar
- **encaminhada** 1 (os dois casos ja escritos do harness moram no scratchpad e nao sao regeneraveis por terceiro): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (metodo() descarta campos extras do caso.json em silencio): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 2 (acrescentar a camada 2, triagem de assunto por embedding, so na direcao de recusar): sem '- classe:'; sera gravada a classe default 'pesquisa'
