---
id: PROP-T-274
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
decidido_por: critico-T274-s1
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

### oportunidade: O ganho da aresta em_revisao -> devolvida e consumido pela guarda do devolvedor: medir se vale uma variante que deixe o critico reabrir o proprio conserto
- decidido_por: critico-T274-s1
- tipo: pesquisa
- morte: morre se, com a variante pre-registrada (o devolvedor por em_revisao pode abrir em_revisao da volta seguinte so quando a devolucao dele citou RC-T-NNN proprio, e o quorum de concluida e o integrador seguem como estao), o teste de separacao da suite aceitar qualquer caso que hoje e recusado fora desse recorte, ou se a contagem de G sobre as 42 elegiveis (medir_aresta_t274.js) ficar abaixo de 18
- porque: RES-T-274 (medir_aresta_t274.js): G = 29 devolucoes aplicaveis sob a guarda, X = 23 em que o mesmo critico reabriu depois, X/G = 0.793, acima do limiar pre-registrado de 0.5; a aresta foi rejeitada porque manter a guarda atual (devolvedor nao abre em_revisao da volta seguinte) obriga um segundo critico em 23 dos 29 casos (X e G acima). A variante relaxa a separacao do devolvedor; isso e decisao de norma (nivel 2/3, DEC-010), nao do executor: registrada, nao proposta como fazer. Sem registro, a rejeicao de T-274 parece fechar a rota quando fecha so a versao com a guarda atual

## Decisão de critico-T274-s1 em 2026-10-27

- **encaminhada** 1 (O ganho da aresta em_revisao -> devolvida e consumido pela guarda do devolvedor: medir se vale uma variante que deixe o critico reabrir o proprio conserto): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
