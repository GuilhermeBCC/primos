---
id: T-069
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-069
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: reproduzir o roundtrip descrito em OP-211 numa tarefa de teste — leva-la a em_conformidade, devolver por defeito formal com --ator A, nao tocar em nenhum byte da outbox e tentar a reentrada no julgamento. Falha se a transicao for aceita com digest identico; falha tambem se, num segundo roundtrip em que a outbox MUDOU, a guarda recusar a reentrada — nesse caso o discriminante escolhido esta apertado demais e o resultado e qual arquivo mudou e por que a guarda nao viu.
criado_em: 2026-08-19T17:29:57.774Z
atualizado_em: 2026-08-19T19:38:39.145Z
---

# T-069 — guarda de digest da outbox na reentrada apos devolucao por defeito formal

## Objetivo

gravar o digest da outbox no evento da devolucao e recusar a reentrada no julgamento enquanto esse digest nao mudar, com codigo de erro proprio que nomeie o evento da devolucao

## Instrucoes

Proposta pelo executor de T-057, confirmada por agente-2. Motivo declarado: OP-155 e OP-211 medem quatro instancias em que a devolucao foi desfeita por transicao sobre bytes que ninguem tocou (T-040, T-056, T-046 e o precedente T-038). Em T-046 a guarda estava escrita em prosa no proprio evento de devolucao, no ledger hash-encadeado, e nao teve efeito nenhum: nenhuma linha de despertar.js ou tarefas.js le motivo de evento. Esta e a peca que nao depende da decisao de estado nem de bundle com .js congelado, e portanto nao herda o acoplamento de OP-141 que travou T-057. Se falhar, o conserto passa a depender inteiramente do roteamento da proposta 2. CRITERIO DE MORTE: reproduzir o roundtrip descrito em OP-211 numa tarefa de teste — leva-la a em_conformidade, devolver por defeito formal com --ator A, nao tocar em nenhum byte da outbox e tentar a reentrada no julgamento. Falha se a transicao for aceita com digest identico; falha tambem se, num segundo roundtrip em que a outbox MUDOU, a guarda recusar a reentrada — nesse caso o discriminante escolhido esta apertado demais e o resultado e qual arquivo mudou e por que a guarda nao viu. NAO promover claim e nao escrever em obsidian/.
