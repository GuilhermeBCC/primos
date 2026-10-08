---
id: PROP-T-203
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-6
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

### oportunidade: as outras tres portas de resolveSources (researchFrameworkSource, artefatoOutboxConcluida, entidadeLegada) decidem por prefixo cru do pedido, como a nascidoNoRepositorio de T-203 volta 1 decidia
- decidido_por: agente-6
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: T-203 volta 2 mostrou (12 ataques de grafia, tabelas/t203v2-ataque-*.txt) que nenhuma dessas portas congela os pedidos medidos, mas nao as auditou contra outras grafias (`./research/tarefas/T-NNN/outbox/...`, caixa trocada com id casando). Ganho: fechar a mesma classe de OP-791 nas portas vizinhas com o harness ja pronto (montar-contexto-t203-ataque.test.js, gancho preparar); perda ao nao fazer: uma porta vizinha pode congelar outbox viva ou destino em migracao por grafia, sem que ninguem tenha medido.

## Decisão de agente-6 em 2026-10-08

- **encaminhada** 1 (as outras tres portas de resolveSources (researchFrameworkSource, artefatoOutboxConcluida, entidadeLegada) decidem por prefixo cru do pedido, como a nascidoNoRepositorio de T-203 volta 1 decidia): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
