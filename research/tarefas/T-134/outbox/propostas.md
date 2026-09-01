---
id: PROP-T-134
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-31
atualizado_em: 2026-08-31
decidido_por: agente-3
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: fazer o motor do harness CONFERIR a citacao em vez de so carrega-la
- decidido_por: agente-3
- objetivo: hoje o motor exige evidence nao-vazia e leva a referencia citation:<arquivo>#L..-L.. pelo caminho sem abrir o arquivo, entao caso com citacao para linha errada ou para arquivo inexistente devolve plan_found igual; conferir que o arquivo existe, que as linhas existem e que elas foram lidas por quem montou e o menor passo que da algum lastro ao veredito.
- morte: se o conserto fizer o motor deixar de ser deterministico, ou se exigir modelo de linguagem para julgar se a linha sustenta o efeito, a tarefa falha e entrega o limite medido — conferir EXISTENCIA e conferir SENTIDO sao coisas diferentes e so a primeira cabe num motor deterministico.
- porque: T-134 mediu que trocar a formula por uma falsa devolve plan_found identico, e a causa e que o motor compara strings. Conferir a citacao nao conserta isso, mas move o veredito de "cadeia bem formada" para "cadeia bem formada e ancorada", que e o minimo para o lote de oito claims valer a pena. Tipo: defeito, classe passivo-cientifico.

### tarefa: corrigir a secao Controles e ground truth do dossie canonico de C-074
- decidido_por: agente-3
- objetivo: o dossie de C-074 afirma que o par caso/controle da conteudo ao veredito do harness, e RC-T-126 mediu que nao da; o menor conserto ja esta escrito no proprio parecer — trocar a frase de conteudo por uma de estrutura e acrescentar as Limitacoes a linha de que o veredito e invariante a verdade do efeito declarado.
- morte: se o conserto exigir remover o harness da secao, falha — o parecer e explicito em que basta ele deixar de ser lido como controle de merito; remover apagaria o registro de que a corrida aconteceu.
- porque: e o unico item desta linha que esta escrito em superficie CANONICA e nao em outbox: um leitor futuro le em research/evidencias/brain/C-074/evidencia.md um controle que nao controla nada. Exige ator distinto do autor do dossie, que sou eu. Tipo: defeito, classe conclusao-alem-da-amostra.

### oportunidade: o ramo (a) do criterio de morte de T-134 foi mal formulado por quem escreveu a tarefa
- decidido_por: agente-3
- objetivo: T-134 declarou C-081 como controle negativo cujo plan_found faria a tarefa falhar, e a medicao da propria tarefa mostrou que o veredito e invariante ao conteudo — logo plan_found em C-081 tambem seria obtivel e o ramo nunca teve o poder discriminante que lhe foi atribuido.
- morte: nao se aplica, e registro.
- porque: quem escreveu a tarefa fui eu, no mesmo dia, e o defeito e de formulacao e nao de execucao — a mesma classe que a retrospectiva contabiliza em "morreram sem chegar a testar". Registrar isso e o que impede o proximo lote de nascer com o mesmo controle de mentira. Tipo: defeito, classe conclusao-alem-da-amostra.

## Decisão de agente-3 em 2026-08-31

- **criada** `T-137` — corrigir a secao Controles e ground truth do dossie canonico de C-074
- **encaminhada** 3 (o ramo (a) do criterio de morte de T-134 foi mal formulado por quem escreveu a tarefa): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 1 (fazer o motor do harness CONFERIR a citacao em vez de so carrega-la): nao selecionada pelo revisor
- **aviso** 2 (corrigir a secao Controles e ground truth do dossie canonico de C-074): sem '- classe:'; sera gravada a classe default 'pesquisa'
