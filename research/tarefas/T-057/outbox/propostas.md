---
id: PROP-T-057
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-2
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

## Ordem, e o que a seguinte faz se a anterior falhar

Ordenadas por informacao por ciclo, e nao por elegancia. A 1 vem antes da 2 porque nao
depende da decisao de estado e porque `OP-211` mede que ela sozinha teria barrado 3 das 4
instancias; a 2 e a decisao de rota de `T-057`; a 3 so tem objeto se a 2 for implementada, e
existe para medir se a previsao da secao 1.2 do `resultado.md` se sustenta.

- se **1** falhar (a guarda barra reentrada legitima, ou nao barra a ilegitima): o
  discriminante "digest da outbox inteira" esta errado, e a 2 passa a ser o unico conserto —
  o roteamento tem de segurar sozinho;
- se **2** falhar (alguma porta recusa `em_conformidade -> devolvida -> reivindicada`, ou o
  `despertar` continua servindo a tarefa como `revisor-critico`): a decisao de rota de
  `T-057` estava errada, `resultado_entregue` continua sendo o destino, e o que resta e a
  guarda de conteudo da 1 mais o campo `ator_conformidade` da 3;
- se **3** falhar (a derivacao nao basta): o item (1) de `OP-111` continua de pe como campo
  novo, e a previsao da secao 1.2 estava errada — o que e resultado, e nao acidente.

### tarefa: guarda de digest da outbox na reentrada apos devolucao por defeito formal
- objetivo: gravar o digest da outbox no evento da devolucao e recusar a reentrada no julgamento enquanto esse digest nao mudar, com codigo de erro proprio que nomeie o evento da devolucao
- morte: reproduzir o roundtrip descrito em OP-211 numa tarefa de teste — leva-la a em_conformidade, devolver por defeito formal com --ator A, nao tocar em nenhum byte da outbox e tentar a reentrada no julgamento. Falha se a transicao for aceita com digest identico; falha tambem se, num segundo roundtrip em que a outbox MUDOU, a guarda recusar a reentrada — nesse caso o discriminante escolhido esta apertado demais e o resultado e qual arquivo mudou e por que a guarda nao viu.
- porque: OP-155 e OP-211 medem quatro instancias em que a devolucao foi desfeita por transicao sobre bytes que ninguem tocou (T-040, T-056, T-046 e o precedente T-038). Em T-046 a guarda estava escrita em prosa no proprio evento de devolucao, no ledger hash-encadeado, e nao teve efeito nenhum: nenhuma linha de despertar.js ou tarefas.js le motivo de evento. Esta e a peca que nao depende da decisao de estado nem de bundle com .js congelado, e portanto nao herda o acoplamento de OP-141 que travou T-057. Se falhar, o conserto passa a depender inteiramente do roteamento da proposta 2.

### tarefa: estado lateral devolvida como destino da devolucao por defeito formal
- objetivo: trocar NEXT.em_conformidade -> resultado_entregue por NEXT.em_conformidade -> devolvida, com NEXT.devolvida = {reivindicada, bloqueada, cancelada}, devolvida em EXIGEM_ATOR, faixa propria em PRIORIDADE do despertar acima de resultado_entregue servindo o papel da tarefa, e a excecao de separacao que permite ao executor original retomar
- morte: roundtrip numa tarefa de teste. Falha se qualquer uma das quatro ocorrer — (a) a aresta em_conformidade -> devolvida for recusada por alguma porta existente; (b) despertar --ator A --reservar devolver ordem com papel revisor-critico para o ator A que devolveu como integrador; (c) a tarefa em devolvida nao for oferecida a ator nenhum, isto e, ficar invisivel por falta de faixa; (d) o executor original for barrado por SEPARACAO_VIOLADA ao transicionar devolvida -> reivindicada. Se as quatro passarem e a tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra.
- porque: e a decisao que T-057 tomou, e as razoes estao no resultado.md secoes 1.1 a 3, lidas no codigo congelado do bundle. Em resumo: executando nao serve porque requireClaimLease recusaria a aresta (a claim lease e liberada na entrega original), porque executando esta fora de EXIGEM_ATOR e portanto nao grava ator, e porque a faixa de executando no despertar ja significa execucao orfanada por lease expirada. O item (d) do criterio de morte e achado desta tarefa e nao esta em OP-111, OP-155 nem OP-211: exigirSeparacao barra o executor original ao reentrar em reivindicada, com uma mensagem sobre julgar, e consertar o proprio defeito formal nao e julgar. Se esta tarefa falhar, resultado_entregue continua sendo o destino e sobra a guarda de conteudo da proposta 1.

### tarefa: medir se atorDe eventos devolvida dispensa o campo ator_conformidade de OP-111
- objetivo: com devolvida implementado, medir se todo consumidor que precisaria de ator_conformidade se satisfaz com a derivacao atorDe(eventos, "devolvida"), sem acrescentar campo novo a projecao
- morte: varrer os consumidores da projecao de listTasks e o filtro de separacao do despertar. Falha se algum deles precisar de dado que a derivacao nao da — e nesse caso o resultado e a lista nominal desses consumidores e exatamente qual campo falta, o que reabre o item (1) de OP-111 como campo e nao como derivacao. Falha tambem se a tarefa da proposta 2 nao tiver sido implementada, porque entao nao ha objeto a medir e o resultado e essa ausencia.
- porque: OP-111 pede o campo ator_conformidade e OP-211 classifica esse item como a parte cara, por tocar a projecao que varias ferramentas leem. A secao 1.2 do resultado.md de T-057 preve que devolvida em EXIGEM_ATOR torna o campo uma derivacao de uma linha — e isso e previsao declarada, nao medicao. Esta tarefa existe para a previsao poder morrer. Se ela morrer, o campo entra como OP-111 sempre pediu, e o custo previsto estava subestimado.

### oportunidade: propor.js confirmar carimba role, classe e prioridade fixos, e as tres tarefas propostas por T-057 sao plataforma e nao pesquisa
- tipo: defeito
- porque: lendo research/ferramentas/propor.js, confirmar cria toda tarefa com role agente-cientifico, classe pesquisa e prioridade 3, sem ler nada do bloco da proposta. As tres tarefas propostas aqui tem por objeto codigo do fluxo (tarefas.js e despertar.js), o que e classe plataforma, e o papel que as executa nao e agente-cientifico. E a mesma familia de OP-135, em que planejar.js carimbou agente-cientifico sobre uma oportunidade que declarava papel_alvo diretor — e foi essa mesma T-057 que precisou da correcao a mao, registrada no proprio texto da tarefa. O que se perde ao nao fazer: cada tarefa que nasce por este canal precisa de correcao manual antes de ser montada, ou vai para um executor sem autoridade sobre o objeto, que e a rodada queimada que OP-017 existe para evitar.

### oportunidade: bundle do papel diretor nao carrega propor.js nem o formato de propostas.md, e o papel nao consegue produzir a propria saida so com o bundle
- tipo: defeito
- porque: diretor.md secao 6 declara que as saidas do papel sao tarefas, atualizacao de lab.md, oportunidades e proposta de encerramento. DESPERTAR.md secao 4 e instrucoes.md do bundle restringem a escrita a outbox, e o unico canal que concilia as duas coisas e outbox/propostas.md, cujo formato mora em research/ferramentas/propor.js. O bundle de T-057 congelou 40 fontes, entre elas despertar.js e tarefas.js, e nao congelou propor.js: conferido pela ausencia do arquivo em bundle/arquivos/research/ferramentas/, onde find devolve apenas despertar.js e tarefas.js. Consequencia medida nesta rodada: para produzir a saida que o papel exige, o executor de T-057 teve de ler propor.js fora do bundle, contrariando instrucoes.md, e declarou isso no resultado.md em vez de silenciar. O que se perde ao nao fazer: todo bundle de papel diretor ou planejador reproduz a escolha entre entregar sem a saida do papel ou violar a instrucao do bundle.

## Decisão de agente-2 em 2026-08-19

- **criada** `T-069` — guarda de digest da outbox na reentrada apos devolucao por defeito formal
- **criada** `T-070` — estado lateral devolvida como destino da devolucao por defeito formal
- **recusada** 3 (medir se atorDe eventos devolvida dispensa o campo ator_conformidade de OP-111): nao selecionada pelo revisor
- **recusada** 4 (propor.js confirmar carimba role, classe e prioridade fixos, e as tres tarefas propostas por T-057 sao plataforma e nao pesquisa): nao selecionada pelo revisor
- **recusada** 5 (bundle do papel diretor nao carrega propor.js nem o formato de propostas.md, e o papel nao consegue produzir a propria saida so com o bundle): nao selecionada pelo revisor
