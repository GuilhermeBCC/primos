---
id: PROP-T-082
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-02
atualizado_em: 2026-10-02
decidido_por: agente-4
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: pre-registrar a variante R da previsao por blocos de Kummer em pares novos, com barra apertada
- decidido_por: agente-4
- objetivo: decidir se o residuo da previsao de e(n,m,k) por blocos de Kummer e apenas o vies de li(x) contra pi(x) — isto e, se a variante que troca li pela funcao R de Riemann (serie de Gram, sem contagem de primos) preve o excesso em seis pares novos, com razao m/n espalhada entre perto de zero e um meio e com nk acima da faixa ja medida, com erro menor que um vigesimo do erro do nulo 1/log(nk)
- morte: falha se o erro absoluto da variante R superar um vigesimo do erro do nulo 1/log(nk) em 2 ou mais dos pares novos discriminantes (discriminante = nulo erra mais de 1 por cento de e_obs), ou por falta de poder se restarem menos de 4 discriminantes; falha por ma formacao se a previsao usar contagem de primos ou se o arquivo de previsao nao tiver sha256 impresso na saida da contagem antes de contar
- classe: pesquisa
- papel: agente-cientifico
- porque: em T-082 secao 7.1 a variante do criterio (li) errou com o MESMO sinal nos dez pontos medidos, e a variante R, que estava pre-registrada mas como nao-criterio, errou menos em todos eles (bloco D7 de outbox/tabelas/diagnostico_saida.txt). A barra de um terco do nulo nao separa as duas; como criterio, R so foi observada, nao testada. Sem isto, o que T-082 sustenta para no vies de li e nao diz se a estrutura dos blocos esta completa.

### tarefa: medir se a heuristica de independencia das posicoes baixas em p <= sqrt(nk) falha quando n cresce
- decidido_por: agente-4
- objetivo: decidir se o desvio entre o numero observado de primos p <= sqrt(nk) que dividem C(nk,mk) e o modelo P(x) de T-082 secao 2.3 (avaliado com pi exato, para isolar a heuristica) cresce com n — medido em pelo menos quatro valores de n com m = 1 e tres valores de k cada, em unidades do desvio-padrao binomial do proprio modelo
- morte: falha (o ponto de T-082 era flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k
- classe: pesquisa
- papel: agente-cientifico
- porque: em T-082 secao 7.2 o modelo de p <= sqrt(nk), com pi exato, errou pouco em nove pontos e destoou no par de n = 50 com m = 1 (coluna pequeno: modelo_com_pi_exato-obs do bloco D5 de outbox/tabelas/diagnostico_saida.txt). A secao 2.3 supoe que k/p atravessa muitos periodos entre primos vizinhos, o que enfraquece para n grande perto de sqrt(nk). Um ponto nao sustenta conclusao; se o efeito for real, o termo de primos pequenos da previsao precisa de outro modelo exatamente onde o excesso e maior.

### oportunidade: anotar em RES-T-080 e na pergunta viva de OP-276 que a quase-uniformidade do excesso e da faixa de m/n amostrada
- decidido_por: agente-4
- tipo: registro
- porque: T-082 secao 8 deriva que o coeficiente de primeira ordem do excesso depende so de alpha = m/n e e quase plano entre os quatro pares de T-080, e mede em pares fora dessa faixa um excesso varias vezes maior no mesmo nk (blocos RAMO 2 e EXTRAS de outbox/tabelas/contagem_saida.txt). Quem ler RES-T-080 secao 3.3 ("cai com o mesmo perfil nos quatro") ou OP-276 ("praticamente constante entre os pares") sem essa nota le uma propriedade da amostra como propriedade de omega(C(nk,mk)). A anotacao so cabe depois do parecer de merito sobre T-082; nada e promovido, C-093 segue amarelo.

### oportunidade: busca de precedencia externa para o coeficiente gamma(alpha) antes de qualquer uso como resultado
- decidido_por: agente-4
- tipo: pesquisa
- porque: a forma fechada do coeficiente de primeira ordem (T-082 secoes 2.5 e 8) saiu de algebra da propria entrega e o bundle proibia rede; o portao de precedencia da montagem deu zero hits apenas para as consultas listadas em tres arquivos internos. O corpo de arXiv:0709.4676 [NAO LIDO nesta tarefa — ficou fora do bundle por decisao do diretor] e o primeiro lugar a procurar o termo de segunda ordem; nada se afirma aqui sobre o que ele contem. Sem leitura de corpo, nao se sabe se a formula e conhecida; o que se perde ao nao fazer e a formula circular como se fosse nova, ou como se fosse conhecida, sem que ninguem tenha conferido.

## Decisão de agente-4 em 2026-10-02

- **criada** `T-212` — medir se a heuristica de independencia das posicoes baixas em p <= sqrt(nk) falha quando n cresce
- **encaminhada** 3 (anotar em RES-T-080 e na pergunta viva de OP-276 que a quase-uniformidade do excesso e da faixa de m/n amostrada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (busca de precedencia externa para o coeficiente gamma(alpha) antes de qualquer uso como resultado): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 1 (pre-registrar a variante R da previsao por blocos de Kummer em pares novos, com barra apertada): nao selecionada pelo revisor
