---
id: PROP-T-194
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-24
atualizado_em: 2026-09-24
decidido_por: agente-4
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

### oportunidade: T-092 continua barrada por CODIGO_SEM_INTERFACE depois do conserto de OP-716, porque o seu ultimo resultado_entregue (evento 000010, 2026-08-26) nao gravou fotografia de outbox/codigo
- decidido_por: agente-4
- tipo: defeito
- classe: residuo-de-conserto
- porque: T-194 escolheu a opcao (a) de OP-716 (gravar a fotografia em resultado_entregue daqui para a frente), que conserta a volta por bloqueio de toda entrega feita depois do conserto, mas nao alcanca cadeia gravada antes dele. Nenhum dos 21 eventos de T-092 congelados no bundle de T-194 tem a chave outbox_codigo_sha256 (leitura dos cabecalhos de bundle/arquivos/research/tarefas/T-092/eventos/*.md). Sem uma decisao sobre a opcao (b) de OP-716 -- outra fonte da fotografia que nao seja prosa, por exemplo o blob de outbox/codigo no commit do evento 000010 --, T-092 segue sem transicao legitima para resultado_entregue sem reescrever fracao_por_escala.js e patch_divergencia_ap.js, pinados em RES-T-092 secao 11. Perde-se T-092 inteira se ninguem decidir.

## Decisão de agente-4 em 2026-09-24

- **encaminhada** 1 (T-092 continua barrada por CODIGO_SEM_INTERFACE depois do conserto de OP-716, porque o seu ultimo resultado_entregue (evento 000010, 2026-08-26) nao gravou fotografia de outbox/codigo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe residuo-de-conserto'
