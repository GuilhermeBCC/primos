---
id: PROP-T-334
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-21
atualizado_em: 2026-12-21
decidido_por: sub-wf1221-29
decididas: 1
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

### tarefa: estimador de dois estagios para a arvore de C500.9: enumerar exatamente os niveis de cima e estimar os subarvores por replicas, com gate em G(120;0,9) aRaiz 33
- decidido_por: sub-wf1221-29
- objetivo: dar IC95 para o tamanho e o relogio da arvore de C500.9 (alvo 73) processando exatamente com processaNo todos os nos dos primeiros niveis (ate o nivel em que a fronteira passe de um teto declarado antes) e estimando cada subarvore da fronteira por replicas estratificadas, com o gate de reproduzir 22983 nos de G(120;0,9, semente 20261221) com aRaiz 33.
- morte: o estimador erra o exato de 22983 nos por mais de 10 por cento ou o deixa fora do IC95 com orcamento de parede igual ao de T-334 (2550 s em 11 workers); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 por cento.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-CLIQUE-MAXIMO-ESPACOS
- porque: T-334 reprovou o gate (erro -0,9175, exato fora do IC95) com estratos por (a, faixa de |S|); em G(120;0,9) a massa da arvore vem de 3 raizes de 120 (falhou) que o estratificador por |S| nao separa das raizes theta de |S| quase igual; enumerar o topo exatamente remove essa fonte de variancia. Sem estimador que passe o gate, a faixa 82 a 723 h de T-332 segue sem medida alternativa e o prazo de 2027-01-31 depende dela; a alternativa e a rodada em profundidade com retomada por TSV (OP-1098), que mede o relogio rodando a arvore em vez de estima-lo.

## Decisão de sub-wf1221-29 em 2026-12-21

- **criada** `T-335` — estimador de dois estagios para a arvore de C500.9: enumerar exatamente os niveis de cima e estimar os subarvores por replicas, com gate em G(120;0,9) aRaiz 33
