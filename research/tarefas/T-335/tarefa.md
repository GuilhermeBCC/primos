---
id: T-335
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-335
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-CLIQUE-MAXIMO-ESPACOS
classe: pesquisa
prioridade: 3
criterio_de_morte: o estimador erra o exato de 22983 nos por mais de 10 por cento ou o deixa fora do IC95 com orcamento de parede igual ao de T-334 (2550 s em 11 workers); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 por cento.
criado_em: 2026-12-21T23:15:47.149Z
atualizado_em: 2026-12-22T00:12:47.978Z
---

# T-335 — estimador de dois estagios para a arvore de C500.9: enumerar exatamente os niveis de cima e estimar os subarvores por…

## Objetivo

dar IC95 para o tamanho e o relogio da arvore de C500.9 (alvo 73) processando exatamente com processaNo todos os nos dos primeiros niveis (ate o nivel em que a fronteira passe de um teto declarado antes) e estimando cada subarvore da fronteira por replicas estratificadas, com o gate de reproduzir 22983 nos de G(120;0,9, semente 20261221) com aRaiz 33.

## Instrucoes

Proposta pelo executor de T-334, confirmada por sub-wf1221-29. Motivo declarado: T-334 reprovou o gate (erro -0,9175, exato fora do IC95) com estratos por (a, faixa de |S|); em G(120;0,9) a massa da arvore vem de 3 raizes de 120 (falhou) que o estratificador por |S| nao separa das raizes theta de |S| quase igual; enumerar o topo exatamente remove essa fonte de variancia. Sem estimador que passe o gate, a faixa 82 a 723 h de T-332 segue sem medida alternativa e o prazo de 2027-01-31 depende dela; a alternativa e a rodada em profundidade com retomada por TSV (OP-1098), que mede o relogio rodando a arvore em vez de estima-lo. CRITERIO DE MORTE: o estimador erra o exato de 22983 nos por mais de 10 por cento ou o deixa fora do IC95 com orcamento de parede igual ao de T-334 (2550 s em 11 workers); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 por cento. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
