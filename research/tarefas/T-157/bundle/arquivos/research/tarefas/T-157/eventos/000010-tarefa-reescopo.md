---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-06T02:31:45.517Z
atualizado_em: 2026-10-06T02:31:45.517Z
id: ef78b930-06e5-4d1f-be88-c4b334954353
evento_id: ef78b930-06e5-4d1f-be88-c4b334954353
tarefa_id: T-157
sequencia: 10
tipo_evento: tarefa.reescopo
ocorrido_em: 2026-10-06T02:31:45.517Z
hash_anterior: 6933016dce4910a1ab278ff8e21a6670b12e7e827ebc6bb8da8e610fac2203de
hash: ddf4ec123c12b65e4d51197e1dde182803e66461179cf1661f2a2537ad5d81d2
estado_operacional: bloqueada
ator: agente-2
fonte: T-157/outbox/resultado.md
fonte_sha256: de6aa299655771ab26b7856b8b45e08643bbf25837d8afb3d83cb5e734f12242
objetivo_anterior_sha256: abdc946df6717765dfb30ddff290db4b36cd4ca0ff8a990edfdbf1d5aff84bd2
objetivo_sha256: abdc946df6717765dfb30ddff290db4b36cd4ca0ff8a990edfdbf1d5aff84bd2
criterio_de_morte_anterior_sha256: 38337d482a2bb105b3fb2864dfccc98fcc5a507134f41c16d89ad02f8633d271
criterio_de_morte: A tarefa falha se: 1. escrita a clausula, um executor ainda puder justificar escrita fora da outbox sem que o caminho esteja no objetivo e no manifesto de montagem — isto e, se a clausula nao estreitar nada; 2. a rota escolhida (papel zelador ou ampliacao nomeada) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e a forma de T-152; 3. (OP-739, RC-T-157 achado 1) a redacao nova da condicao de congelamento, testada literalmente e por comando contra research/tarefas/T-152/manifesto-montagem.md, deixar fora de cobertura qualquer um dos quatro caminhos que T-152 escreveu — research/ferramentas/busca-literal.js e research/testes/busca-literal.test.js (inexistentes na montagem, ausentes de todas as secoes) e test/run.js e package.json (em Referencias nao resolvidas por OP-609, com sha256 pinado por transcricao em anexo); a entrega tem de publicar a tabela caminho x secao x condicao satisfeita e o comando que a gerou; 4. o conserto de 3 for obtido afrouxando 1 — por exemplo, aceitando caminho novo so porque o objetivo o menciona como assunto, e nao como caminho que a execucao escreve, ou aceitando referencia nao resolvida sem sha256 pinado no manifesto.
classe_anterior: plataforma
classe: plataforma
motivo: Reescopo de diretor sobre T-157 bloqueada por OP-739 (aceita; planejador-g1 decidiu que o conserto e a reentrega de T-157 apos reescopo, sem tarefa nova). Reproduzi o achado de RC-T-157 por comando proprio: sed da secao Arquivos de research/tarefas/T-152/manifesto-montagem.md + grep -cF por caminho deu 0 de 4 caminhos em Arquivos; Referencias nao resolvidas tem test/run.js e package.json (1 cada) e nenhum dos dois caminhos novos (0 cada). Mudo so o criterio de morte: mantenho os dois ramos originais e acrescento o teste de morte de OP-739 (cobrir os quatro caminhos contra o manifesto real de T-152, com tabela e comando) e uma trava contra consertar o ramo 3 afrouxando o ramo 1. Objetivo e classe ficam. Reescopar em vez de cancelar porque a cláusula proposta ainda nao foi promovida e o defeito e de redacao, conserto de um ciclo (OP-739 secao Custo); cancelar deixaria T-152 sem norma escrita, que e o motivo da tarefa. Fonte de ancoragem: T-157/outbox/resultado.md, sha256 de6aa299655771ab26b7856b8b45e08643bbf25837d8afb3d83cb5e734f12242 (sha256sum), a entrega cuja condicao 2 falhou. Nao fecho RC-T-157: e ato de revisor-critico.
---

# Evento 000010 — tarefa.reescopo

## Motivo

Reescopo de diretor sobre T-157 bloqueada por OP-739 (aceita; planejador-g1 decidiu que o conserto e a reentrega de T-157 apos reescopo, sem tarefa nova). Reproduzi o achado de RC-T-157 por comando proprio: sed da secao Arquivos de research/tarefas/T-152/manifesto-montagem.md + grep -cF por caminho deu 0 de 4 caminhos em Arquivos; Referencias nao resolvidas tem test/run.js e package.json (1 cada) e nenhum dos dois caminhos novos (0 cada). Mudo so o criterio de morte: mantenho os dois ramos originais e acrescento o teste de morte de OP-739 (cobrir os quatro caminhos contra o manifesto real de T-152, com tabela e comando) e uma trava contra consertar o ramo 3 afrouxando o ramo 1. Objetivo e classe ficam. Reescopar em vez de cancelar porque a cláusula proposta ainda nao foi promovida e o defeito e de redacao, conserto de um ciclo (OP-739 secao Custo); cancelar deixaria T-152 sem norma escrita, que e o motivo da tarefa. Fonte de ancoragem: T-157/outbox/resultado.md, sha256 de6aa299655771ab26b7856b8b45e08643bbf25837d8afb3d83cb5e734f12242 (sha256sum), a entrega cuja condicao 2 falhou. Nao fecho RC-T-157: e ato de revisor-critico.
