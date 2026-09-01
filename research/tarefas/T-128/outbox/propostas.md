---
id: PROP-T-128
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

### oportunidade: T-130 duplica T-128 e nasceu do mesmo achado, por caminhos que se cruzaram
- decidido_por: agente-3
- objetivo: T-128 foi criada por ordem direta do dono e T-130 foi criada pelo revisor de T-126 confirmando a proposta equivalente, as duas com o mesmo objeto — dar a migrar.js o comando de promover —, e o trabalho ja esta entregue em T-128.
- morte: nao se aplica, e registro; a decisao de cancelar T-130 e de diretor.
- porque: o cruzamento nao e erro de ninguem: ordem direta e confirmacao de proposta sao dois canais legitimos de admissao e nenhum dos dois consulta o outro. Vale registrar porque vai repetir toda vez que o dono mandar fazer algo que ja esta proposto numa outbox pendente de revisao. Tipo: defeito, classe divergencia-nao-comparada.

### oportunidade: promover ainda nao tem quem chame, e o comando sozinho nao migra nada
- decidido_por: agente-3
- objetivo: `migrar.js promote` existe desde 2026-08-31 e nenhuma entidade foi promovida; as 70 linhas de claim seguem em `preparada`, e nada no despertar oferece a promocao como ordem a nenhum papel.
- morte: nao se aplica, e registro.
- porque: T-128 escreveu a ferramenta e declarou que usa-la e outro ato, com parecer e ator distinto. Se ninguem ligar a promocao ao fluxo, o comando vira ferramenta que existe e nao roda — a mesma classe de coisa que projetar.js virou entre 18 e 21/ago. Tipo: registro.

### tarefa: promover C-074, que e a unica entidade hoje pronta para a primeira promocao real
- decidido_por: agente-3
- objetivo: C-074 teve o dossie completado as 7 secoes por T-126, o compare-claim devolve ok, nao tem parecer bloqueante e o teste seco de promote devolve ok — e seria a PRIMEIRA entidade do repositorio a chegar a fase migrada.
- morte: se ao promover o validador reprovar e a escrita for desfeita por PROMOCAO_INVALIDA, a tarefa falha e entrega o erro — porque ai as regras plenas que voltam em migrada mordem algo que a leitura de T-126 nao previu, e isso e achado sobre TODAS as futuras promocoes e nao sobre C-074.
- porque: o ramo de validar.js que retira a isencao de FASES_ISENTAS nunca rodou sobre entidade real, porque nenhuma jamais esteve em migrada. A primeira promocao exercita esse caminho pela primeira vez em producao, e e melhor que seja a entidade mais conferida do repositorio do que uma escolhida por acaso no meio de um lote. Exige parecer de merito de T-126 fechado antes.

## Decisão de agente-3 em 2026-08-31

- **criada** `T-132` — promover C-074, que e a unica entidade hoje pronta para a primeira promocao real
- **encaminhada** 1 (T-130 duplica T-128 e nasceu do mesmo achado, por caminhos que se cruzaram): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 2 (promover ainda nao tem quem chame, e o comando sozinho nao migra nada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **aviso** 3 (promover C-074, que e a unica entidade hoje pronta para a primeira promocao real): sem '- classe:'; sera gravada a classe default 'pesquisa'
